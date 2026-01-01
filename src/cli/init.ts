import * as p from "@clack/prompts";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { execSync } from "child_process";
import { validatePackageName, validateEmail } from "../utils/validation";
import { isGitRepository, getOriginUrl, renameOriginToUpstream, reinitializeGit } from "../utils/git";

/**
 * Initialize a new PandaCSS preset with interactive prompts
 */
export async function initPreset(cwd: string = process.cwd()) {
  console.clear();

  p.intro("🐼 PandaCSS Preset Generator");

  const packageJsonPath = join(cwd, "package.json");

  if (!existsSync(packageJsonPath)) {
    p.outro("❌ No package.json found. Please run this command in a valid npm project.");
    process.exit(1);
  }

  const currentPackageJson = JSON.parse(readFileSync(packageJsonPath, "utf-8"));

  // Collect user inputs
  const presetName = await p.text({
    message: "What is your preset name?",
    placeholder: "@your-scope/panda-preset-name",
    initialValue: currentPackageJson.name || "",
    validate: validatePackageName,
  });

  if (p.isCancel(presetName)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const description = await p.text({
    message: "Preset description:",
    placeholder: "A PandaCSS preset that...",
    initialValue: currentPackageJson.description || "",
  });

  if (p.isCancel(description)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const authorName = await p.text({
    message: "Author name:",
    placeholder: "Your Name",
    initialValue: currentPackageJson.author?.split("<")[0]?.trim() || "",
  });

  if (p.isCancel(authorName)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  const authorEmail = await p.text({
    message: "Author email (optional):",
    placeholder: "your.email@example.com",
    initialValue: currentPackageJson.author?.match(/<(.+)>/)?.[1] || "",
    validate: validateEmail,
  });

  if (p.isCancel(authorEmail)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  // Ask what to include in the preset
  const presetFeatures = await p.multiselect({
    message: "What would you like to include in your preset?",
    options: [
      { value: "tokens", label: "Design tokens (colors, spacing, etc.)", hint: "recommended" },
      { value: "semanticTokens", label: "Semantic tokens (theme-aware tokens)" },
      { value: "recipes", label: "Recipes (component variants)" },
      { value: "patterns", label: "Patterns (layout helpers)" },
      { value: "utilities", label: "Utilities (custom CSS utilities)" },
      { value: "conditions", label: "Conditions (custom breakpoints/variants)" },
      { value: "globalCss", label: "Global CSS (reset, base styles)" },
    ],
    initialValues: ["tokens", "semanticTokens"],
  });

  if (p.isCancel(presetFeatures)) {
    p.cancel("Operation cancelled.");
    process.exit(0);
  }

  // Handle git repository setup
  const gitRepo = isGitRepository(cwd);
  let gitAction: string | symbol = "keep";

  if (gitRepo) {
    const remoteUrl = getOriginUrl(cwd);

    gitAction = await p.select({
      message: "Git repository detected. What would you like to do?",
      options: [
        { value: "keep", label: "Keep existing .git as-is" },
        { value: "upstream", label: `Add current origin as upstream (${remoteUrl || "unknown"})` },
        { value: "fresh", label: "Remove .git and initialize fresh repository" },
      ],
    });

    if (p.isCancel(gitAction)) {
      p.cancel("Operation cancelled.");
      process.exit(0);
    }
  }

  // Show spinner while processing
  const s = p.spinner();
  s.start("Setting up your preset...");

  try {
    // Update package.json
    const updatedPackageJson = {
      ...currentPackageJson,
      name: presetName as string,
      description: description as string,
      author: authorEmail
        ? `${authorName} <${authorEmail}>`
        : authorName as string,
      bin: {
        "panda-preset": "./dist/cli/index.js"
      }
    };

    writeFileSync(packageJsonPath, JSON.stringify(updatedPackageJson, null, 2) + "\n");

    // Create directories based on selected features
    const features = presetFeatures as string[];
    const dirsToCreate: string[] = [];

    if (features.includes("tokens")) dirsToCreate.push("tokens");
    if (features.includes("semanticTokens")) dirsToCreate.push("semantic-tokens");
    if (features.includes("recipes")) dirsToCreate.push("recipes");
    if (features.includes("patterns")) dirsToCreate.push("patterns");
    if (features.includes("utilities")) dirsToCreate.push("utilities");
    if (features.includes("globalCss")) dirsToCreate.push("styles");

    // Create directories
    const srcDir = join(cwd, "src");
    for (const dir of dirsToCreate) {
      const dirPath = join(srcDir, dir);
      if (!existsSync(dirPath)) {
        execSync(`mkdir -p "${dirPath}"`, { cwd });
      }
    }

    // Generate preset file
    const presetPath = join(srcDir, "preset.ts");
    let imports = `import type { Preset } from "@pandacss/types";\nimport { definePreset } from "@pandacss/dev";\n`;
    let presetConfig = `export const preset = definePreset({\n  name: "${presetName}",\n`;

    // Add imports and config based on selected features
    if (features.includes("conditions")) {
      imports += `import { conditions } from "./conditions";\n`;
      presetConfig += `  conditions,\n`;
    }

    if (features.includes("utilities")) {
      imports += `import * as utilities from "./utilities";\n`;
      presetConfig += `  utilities,\n`;
    }

    if (features.includes("patterns")) {
      imports += `import * as patterns from "./patterns";\n`;
      presetConfig += `  patterns,\n`;
    }

    presetConfig += `  theme: {\n    extend: {\n`;

    if (features.includes("tokens")) {
      imports += `import * as tokens from "./tokens";\n`;
      presetConfig += `      tokens,\n`;
    }

    if (features.includes("semanticTokens")) {
      imports += `import * as semanticTokens from "./semantic-tokens";\n`;
      presetConfig += `      semanticTokens,\n`;
    }

    if (features.includes("recipes")) {
      imports += `import * as recipes from "./recipes";\n`;
      presetConfig += `      recipes,\n`;
    }

    presetConfig += `    },\n  },\n`;

    if (features.includes("globalCss")) {
      imports += `import { globalStyles as globalCss } from "./styles";\n`;
      presetConfig += `  globalCss,\n`;
    }

    presetConfig += `});\n`;

    writeFileSync(presetPath, imports + "\n" + presetConfig);

    // Generate index.ts
    const indexPath = join(srcDir, "index.ts");
    const indexContent = `import { createPreset } from "./lib/preset-factory";
import { preset } from "./preset";

export const ${(presetName as string).replace(/[@\/\-]/g, "_")}Preset = preset;

export { createPreset, preset };
export type { CreatePresetOptions, Preset } from "./lib/preset-factory";
`;

    writeFileSync(indexPath, indexContent);

    // Create placeholder files for selected features
    if (features.includes("tokens") && !existsSync(join(srcDir, "tokens", "index.ts"))) {
      writeFileSync(
        join(srcDir, "tokens", "index.ts"),
        `export const colors = {\n  brand: { value: "#6366f1" },\n};\n`
      );
    }

    if (features.includes("semanticTokens") && !existsSync(join(srcDir, "semantic-tokens", "index.ts"))) {
      writeFileSync(
        join(srcDir, "semantic-tokens", "index.ts"),
        `export const colors = {\n  primary: { value: "{colors.brand}" },\n};\n`
      );
    }

    if (features.includes("recipes") && !existsSync(join(srcDir, "recipes", "index.ts"))) {
      writeFileSync(
        join(srcDir, "recipes", "index.ts"),
        `export { button } from "./button";\n`
      );
      writeFileSync(
        join(srcDir, "recipes", "button.ts"),
        `import { defineRecipe } from "@pandacss/dev";\n\nexport const button = defineRecipe({\n  className: "button",\n  base: {\n    display: "inline-flex",\n  },\n});\n`
      );
    }

    if (features.includes("patterns") && !existsSync(join(srcDir, "patterns", "index.ts"))) {
      writeFileSync(
        join(srcDir, "patterns", "index.ts"),
        `export const patterns = {};\n`
      );
    }

    if (features.includes("utilities") && !existsSync(join(srcDir, "utilities", "index.ts"))) {
      writeFileSync(
        join(srcDir, "utilities", "index.ts"),
        `export const utilities = {};\n`
      );
    }

    if (features.includes("conditions") && !existsSync(join(srcDir, "conditions.ts"))) {
      writeFileSync(
        join(srcDir, "conditions.ts"),
        `export const conditions = {};\n`
      );
    }

    if (features.includes("globalCss") && !existsSync(join(srcDir, "styles", "index.ts"))) {
      writeFileSync(
        join(srcDir, "styles", "index.ts"),
        `export const globalStyles = {};\n`
      );
    }

    // Handle git operations
    if (gitAction === "fresh") {
      reinitializeGit(cwd);
      s.message("Initialized fresh git repository");
    } else if (gitAction === "upstream") {
      const remoteUrl = getOriginUrl(cwd);
      if (remoteUrl) {
        try {
          renameOriginToUpstream(cwd);
          s.message(`Renamed origin to upstream: ${remoteUrl}`);
        } catch (error) {
          s.message("Note: Could not rename remote (might already exist)");
        }
      }
    }

    s.stop("✅ Preset setup complete!");

    p.note(
      `Next steps:

1. Install dependencies:
   pnpm install

2. Update src/preset.ts with your design tokens

3. Build your preset:
   pnpm build

4. Test in a PandaCSS project:
   Add to panda.config.ts:

   import { ${(presetName as string).replace(/[@\/\-]/g, "_")}Preset } from "${presetName}"

   export default defineConfig({
     presets: [${(presetName as string).replace(/[@\/\-]/g, "_")}Preset],
   })
`,
      "Getting started"
    );

    p.outro("Happy coding! 🐼✨");
  } catch (error) {
    s.stop("❌ Setup failed");
    p.outro(`Error: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}

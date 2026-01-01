import { Command } from "commander";
import { initPreset } from "./init";

const program = new Command();

program
  .name("panda-preset")
  .description("PandaCSS Preset CLI - Scaffold and manage PandaCSS presets")
  .version("1.0.0");

program
  .command("init")
  .description("Initialize a new PandaCSS preset with interactive prompts")
  .action(async () => {
    await initPreset(process.cwd());
  });

// Default to init if no command specified
if (!process.argv.slice(2).length) {
  initPreset(process.cwd());
} else {
  program.parse(process.argv);
}

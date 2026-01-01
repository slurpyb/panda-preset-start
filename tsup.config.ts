import { defineConfig, Options } from "tsup";

const baseConfig: Options = {
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  splitting: false,
  treeshake: true,
  outExtension: ({ format }) => ({
    js: format === "esm" ? ".mjs" : ".cjs",
    dts: format === "esm" ? ".d.mts" : ".d.cts",
  }),
};

export default defineConfig([
  // Preset build (no shebang)
  {
    ...baseConfig,
    entry: {
      preset: "./src/index.ts",
    },
  },
  // CLI build (with shebang)
  {
    ...baseConfig,
    entry: {
      "cli/index": "./src/cli/index.ts",
    },
    esbuildOptions(options) {
      options.banner = {
        js: '#!/usr/bin/env node\n',
      };
    },
  },
]);

import type { Preset } from "@pandacss/types";
import { definePreset } from "@pandacss/dev";
import * as tokens from "./tokens";
import * as semanticTokens from "./semantic-tokens";
import { globalStyles as globalCss } from "./styles";
import {
  createRadixColors,
  defaultRadixConfig,
  type RadixColorsConfig,
  type ColorPresetOptions,
} from "./lib/colors/index.ts";

/**
 * Default preset with base color tokens
 *
 * Uses the base token structure without Radix color generation.
 * For a full color system with accent/gray/background colors,
 * use createColorsPreset() instead.
 */
export const preset = definePreset({
  name: "@slurpyb/preset-colors",
  theme: {
    extend: {
      tokens,
      semanticTokens,
    },
  },
  globalCss,
});

/**
 * Creates a preset with a complete Radix color system
 *
 * @param options - Color configuration options
 * @returns PandaCSS preset with generated color tokens
 *
 * @example
 * ```ts
 * // Basic usage with custom accent color
 * export const myPreset = createColorsPreset({
 *   accentColor: { name: "brand", light: "#6366f1", dark: "#818cf8" },
 * });
 *
 * // Full customization
 * export const customPreset = createColorsPreset({
 *   accentColor: { name: "primary", light: "#3b82f6", dark: "#60a5fa" },
 *   grayColor: { name: "neutral", light: "#6b7280", dark: "#9ca3af" },
 *   backgroundColor: { name: "surface", light: "#fafafa", dark: "#0a0a0a" },
 * });
 * ```
 */
export function createColorsPreset(options?: Partial<ColorPresetOptions>): Preset {
  const config: RadixColorsConfig = {
    accentColor: options?.accentColor ?? defaultRadixConfig.accentColor,
    grayColor: options?.grayColor ?? defaultRadixConfig.grayColor,
    backgroundColor: options?.backgroundColor ?? defaultRadixConfig.backgroundColor,
  };

  const colorSystem = createRadixColors(config);

  return definePreset({
    name: "@slurpyb/preset-colors",
    theme: {
      extend: {
        tokens: {
          ...tokens,
          colors: colorSystem.tokens,
        },
        semanticTokens: {
          ...semanticTokens,
          colors: colorSystem.semanticTokens,
        },
      },
    },
    globalCss,
  });
}

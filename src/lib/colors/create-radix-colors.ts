/**
 * Radix Colors Factory
 *
 * Main factory function for generating a complete Radix color system
 * with tokens and semantic tokens for PandaCSS presets.
 */

import { generateRadixColors } from "radix-theme-generator";
import { defineTokens, defineSemanticTokens } from "@pandacss/dev";
import type { RadixColorsConfig, ColorTokenResult } from "./types.ts";
import { createColorTokens, createToken, baseColorTokens } from "./radix-tokens.ts";
import { createSemanticTokens, baseUISemanticTokens } from "./radix-semantic-tokens.ts";

/**
 * Creates a complete Radix color system from the given configuration
 *
 * @param config - Radix colors configuration with accent, gray, and background colors
 * @returns Object containing tokens and semanticTokens for PandaCSS
 *
 * @example
 * ```ts
 * const colors = createRadixColors({
 *   accentColor: { name: "primary", light: "#6366f1", dark: "#818cf8" },
 *   grayColor: { name: "gray", light: "#6b7280", dark: "#9ca3af" },
 *   backgroundColor: { name: "canvas", light: "#ffffff", dark: "#0a0a0a" },
 * });
 *
 * // Use in preset:
 * definePreset({
 *   theme: {
 *     extend: {
 *       tokens: { colors: colors.tokens },
 *       semanticTokens: { colors: colors.semanticTokens },
 *     },
 *   },
 * });
 * ```
 */
export function createRadixColors(config: RadixColorsConfig): ColorTokenResult {
  const { accentColor, grayColor, backgroundColor } = config;

  // Generate Radix color palettes for light and dark modes
  const lightPalette = generateRadixColors({
    appearance: "light",
    accent: accentColor.light,
    gray: grayColor.light,
    background: backgroundColor.light,
  });

  const darkPalette = generateRadixColors({
    appearance: "dark",
    accent: accentColor.dark,
    gray: grayColor.dark,
    background: backgroundColor.dark,
  });

  // Create accent color tokens for both modes
  const accentTokens = {
    ...createColorTokens({
      appearance: "light",
      scale: lightPalette.accentScale,
      alpha: lightPalette.accentScaleAlpha,
      contrast: lightPalette.accentContrast,
      surface: lightPalette.accentSurface,
    }),
    ...createColorTokens({
      appearance: "dark",
      scale: darkPalette.accentScale,
      alpha: darkPalette.accentScaleAlpha,
      contrast: darkPalette.accentContrast,
      surface: darkPalette.accentSurface,
    }),
  };

  // Create gray color tokens for both modes
  const grayTokens = {
    ...createColorTokens({
      appearance: "light",
      scale: lightPalette.grayScale,
      alpha: lightPalette.grayScaleAlpha,
      surface: lightPalette.graySurface,
    }),
    ...createColorTokens({
      appearance: "dark",
      scale: darkPalette.grayScale,
      alpha: darkPalette.grayScaleAlpha,
      surface: darkPalette.graySurface,
    }),
  };

  // Create background tokens
  const backgroundTokens = {
    ...createToken("light", lightPalette.background),
    ...createToken("dark", darkPalette.background),
  };

  // Assemble all tokens
  const tokens = defineTokens.colors({
    [accentColor.name]: accentTokens,
    gray: grayTokens,
    [backgroundColor.name]: backgroundTokens,
    ...baseColorTokens,
  });

  // Assemble semantic tokens
  const colorSemanticTokens = createSemanticTokens({
    accentName: accentColor.name,
    grayName: grayColor.name,
  });

  const semanticTokens = defineSemanticTokens.colors({
    ...baseUISemanticTokens,
    ...colorSemanticTokens,
  });

  return {
    tokens,
    semanticTokens,
  };
}

/**
 * Default Radix color configuration
 * Uses a purple accent with slate gray
 */
export const defaultRadixConfig: RadixColorsConfig = {
  accentColor: {
    name: "accent",
    light: "#6366f1",
    dark: "#818cf8",
  },
  grayColor: {
    name: "gray",
    light: "#64748b",
    dark: "#94a3b8",
  },
  backgroundColor: {
    name: "canvas",
    light: "#ffffff",
    dark: "#0a0a0a",
  },
};

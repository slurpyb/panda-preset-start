/**
 * Color Generation Module
 *
 * Re-exports all color generation utilities for creating comprehensive
 * color systems in PandaCSS presets.
 */

// Types
export type {
  ColorValue,
  NamedColor,
  ColorTokenResult,
  RadixColorScale,
  RadixPalette,
  RadixColorsConfig,
  CreateRadixTokensOptions,
  HueOptions,
  SaturationOptions,
  LightnessOptions,
  RampensauColorOptions,
  RampensauColorsConfig,
  PaletteColorsConfig,
  ColorsConfig,
  ColorPresetOptions,
} from "./types.ts";

// Radix color utilities
export { createRadixColors, defaultRadixConfig } from "./create-radix-colors.ts";
export { createColorTokens, createToken, baseColorTokens } from "./radix-tokens.ts";
export { createSemanticTokens, baseUISemanticTokens } from "./radix-semantic-tokens.ts";

// Rampensau color utilities
export { colorRamp, createRampensauTokens, colorRampToTokens } from "./rampensau.ts";

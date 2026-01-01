import { createPreset } from "./lib/preset-factory";
import { preset, createColorsPreset } from "./preset";

export const _slurpyb_preset_colorsPreset = preset;

// Preset exports
export { createPreset, preset, createColorsPreset };
export type { CreatePresetOptions, Preset } from "./lib/preset-factory";

// Color generation utilities
export {
  // Radix color utilities
  createRadixColors,
  createColorTokens,
  createToken,
  createSemanticTokens,
  baseColorTokens,
  baseUISemanticTokens,
  defaultRadixConfig,
  // Rampensau color utilities
  colorRamp,
  createRampensauTokens,
  colorRampToTokens,
} from "./lib/colors/index.ts";

// Color types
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
} from "./lib/colors/index.ts";

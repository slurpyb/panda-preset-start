import { createPreset } from "./lib/preset-factory";
import { preset } from "./preset";

// Default preset export
export const _slurpyb_preset_utopiaPreset = preset;

// Main exports
export { createPreset, preset };
export type { CreatePresetOptions, Preset, UtopiaPresetConfig } from "./lib/preset-factory";

// Utopia calculation utilities (for advanced usage)
export {
  // Core calculation functions
  calculateClamp,
  calculateClamps,
  calculateTypeScale,
  calculateSpaceScale,
  checkWCAG,

  // Token generators
  generateSpacingTokens,
  generateFontSizeTokens,
  getSpaceScale,
  getTypeScale,

  // Helper utilities
  roundValue,
  getRelativeUnit,

  // Default configuration
  defaultUtopiaConfig,
} from "./lib/utopia";

// Utopia types
export type {
  UtopiaRelativeTo,
  UtopiaLabelStyle,
  UtopiaTypeConfig,
  UtopiaStep,
  UtopiaSpaceConfig,
  UtopiaSize,
  UtopiaSpaceScale,
  UtopiaClampsConfig,
  UtopiaClampConfig,
  UtopiaClamp,
} from "./lib/utopia";

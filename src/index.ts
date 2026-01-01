import { createPreset } from "./lib/preset-factory";
import { preset } from "./preset";

/**
 * Example preset instance
 * This can be customized or removed when creating your own preset
 */
export const examplePreset = preset;

/**
 * Export the preset factory function
 */
export { createPreset, preset };

/**
 * Export types for convenience
 */
export type { CreatePresetOptions, Preset } from "./lib/preset-factory";

/**
 * Default export for convenience
 */
export default preset;

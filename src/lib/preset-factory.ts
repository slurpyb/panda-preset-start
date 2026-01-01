import { definePreset } from "@pandacss/dev";
import type { Preset } from "@pandacss/types";

/**
 * Options for creating a PandaCSS preset
 */
export interface CreatePresetOptions {
  /**
   * The name of the preset
   */
  name: string;

  /**
   * Preset description
   */
  description?: string;

  /**
   * Theme configuration
   * @see https://panda-css.com/docs/customization/theme
   */
  theme?: Preset["theme"];

  /**
   * Conditions (responsive variants, color modes, etc.)
   * @see https://panda-css.com/docs/concepts/conditional-styles
   */
  conditions?: Preset["conditions"];

  /**
   * Utilities configuration
   * @see https://panda-css.com/docs/customization/utilities
   */
  utilities?: Preset["utilities"];

  /**
   * Patterns configuration
   * @see https://panda-css.com/docs/concepts/patterns
   */
  patterns?: Preset["patterns"];

  /**
   * Global CSS
   * @see https://panda-css.com/docs/concepts/global-styles
   */
  globalCss?: Preset["globalCss"];

  /**
   * Static CSS
   * @see https://panda-css.com/docs/guides/static-css
   */
  staticCss?: Preset["staticCss"];

  /**
   * Global variables
   */
  globalVars?: Preset["globalVars"];

  /**
   * Global font faces
   */
  globalFontface?: Preset["globalFontface"];
}

/**
 * Creates a PandaCSS preset with the specified configuration
 *
 * @example
 * ```ts
 * import { createPreset } from "@slurpyb/panda-preset-start";
 *
 * export const myPreset = createPreset({
 *   name: "my-awesome-preset",
 *   description: "My custom design system",
 *   theme: {
 *     extend: {
 *       tokens: {
 *         colors: {
 *           brand: { value: "#6366f1" }
 *         }
 *       }
 *     }
 *   }
 * });
 * ```
 */
export function createPreset(options: CreatePresetOptions): Preset {
  const {
    name,
    theme,
    conditions,
    utilities,
    patterns,
    globalCss,
    staticCss,
    globalVars,
    globalFontface,
  } = options;

  return definePreset({
    name,
    theme,
    conditions,
    utilities,
    patterns,
    globalCss,
    staticCss,
    globalVars,
    globalFontface,
  });
}

/**
 * Re-export types for convenience
 */
export type { Preset } from "@pandacss/types";

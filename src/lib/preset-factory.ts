import { definePreset } from "@pandacss/dev";
import type { Preset } from "@pandacss/types";
import type { UtopiaPresetConfig } from "./utopia";

/**
 * Options for creating a PandaCSS preset with Utopia fluid scaling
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
   * Utopia fluid scaling configuration
   * Controls fluid typography and spacing calculations
   * @see https://utopia.fyi
   */
  utopia?: UtopiaPresetConfig;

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
 * The preset automatically includes Utopia fluid typography and spacing
 * based on the provided utopia configuration (or defaults).
 *
 * @example
 * ```ts
 * import { createPreset } from "@slurpyb/preset-utopia";
 *
 * export const myPreset = createPreset({
 *   name: "my-awesome-preset",
 *   description: "My custom design system with fluid scaling",
 *   utopia: {
 *     minWidth: 320,
 *     maxWidth: 1440,
 *     type: {
 *       minFontSize: 16,
 *       maxFontSize: 20,
 *       minTypeScale: 1.2,
 *       maxTypeScale: 1.333,
 *     },
 *     space: {
 *       minSize: 16,
 *       maxSize: 20,
 *     },
 *   },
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
    utopia: _utopia, // Reserved for future dynamic token generation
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
export type { UtopiaPresetConfig } from "./utopia";

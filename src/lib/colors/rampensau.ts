/**
 * Rampensau Color Ramp Generation
 *
 * Creates color ramps using the Rampensau library for custom color palettes.
 * Generates smooth gradients with configurable hue, saturation, and lightness.
 */

import { generateColorRamp, colorUtils } from "rampensau";
import type { RampensauColorOptions, RampensauColorsConfig } from "./types.ts";
import type { Tokens } from "@pandacss/types";

/**
 * Default easing function for saturation
 * Creates an ease-in-out-cubic curve
 */
const defaultSaturationEasing = (x: number): number =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

/**
 * Default easing function for lightness
 * Creates a smooth cosine curve
 */
const defaultLightnessEasing = (x: number): number =>
  -(Math.cos(Math.PI * x) - 1) / 2;

/**
 * Generates a color ramp from the given options
 *
 * @param options - Color ramp configuration
 * @returns Array of color objects with index keys and HSL values
 *
 * @example
 * ```ts
 * const ramp = colorRamp({
 *   count: 10,
 *   hue: { start: 200, cycles: 0.5, center: 0.5 },
 *   saturation: { min: 0.2, max: 0.9 },
 *   lightness: { min: 0.1, max: 0.95 },
 * });
 * // Returns: [{ "50": "hsl(200, 20%, 95%)" }, { "100": "hsl(205, 30%, 85%)" }, ...]
 * ```
 */
export function colorRamp(options: RampensauColorOptions): Array<Record<string, string>> {
  const { count = 10, hue, saturation, lightness } = options;

  const colors: [number, number, number][] = generateColorRamp({
    hStart: hue.start,
    hCycles: hue.cycles,
    hStartCenter: hue.center,
    total: count,
    lRange: [lightness.min, lightness.max],
    sRange: [saturation.min, saturation.max],
    hEasing: (x: number) => x, // Linear hue easing
    sEasing: saturation.easing ?? defaultSaturationEasing,
    lEasing: defaultLightnessEasing,
  });

  // Convert index to standard color scale naming (50, 100, 200, ..., 900)
  const getIndex = (idx: number): string => (idx === 0 ? "50" : String(idx * 100));

  return colors.map((color, idx) => ({
    [getIndex(idx)]: colorUtils.colorToCSS(color, "hsl"),
  }));
}

/**
 * Creates color tokens from a Rampensau palette configuration
 *
 * @param config - Rampensau colors configuration
 * @returns Tokens structure with nested color definitions
 *
 * @example
 * ```ts
 * const tokens = createRampensauTokens({
 *   themeName: "custom",
 *   palette: {
 *     primary: {
 *       hue: { start: 220, cycles: 0.2, center: 0.5 },
 *       saturation: { min: 0.3, max: 0.8 },
 *       lightness: { min: 0.15, max: 0.9 },
 *     },
 *   },
 * });
 * ```
 */
export function createRampensauTokens(
  config: RampensauColorsConfig
): Record<string, { tokens: { colors: Tokens["colors"] } }> {
  const { themeName, palette } = config;

  const result: Record<string, { tokens: { colors: Tokens["colors"] } }> = {
    [themeName]: { tokens: { colors: {} } },
  };

  for (const paletteName of Object.keys(palette)) {
    const paletteOptions = palette[paletteName];
    const ramp = colorRamp(paletteOptions);

    // Initialize the palette object
    const colors = result[themeName].tokens.colors as Record<string, Record<string, { value: string }>>;
    colors[paletteName] = {};

    // Add each color step to the palette
    for (const colorStep of ramp) {
      const key = Object.keys(colorStep)[0];
      const value = colorStep[key];
      colors[paletteName][key] = { value };
    }
  }

  return result;
}

/**
 * Exports the color ramp as flat token definitions
 *
 * @param options - Color ramp configuration
 * @returns Flat token object with color values
 */
export function colorRampToTokens(
  options: RampensauColorOptions
): Record<string, { value: string }> {
  const ramp = colorRamp(options);
  const tokens: Record<string, { value: string }> = {};

  for (const colorStep of ramp) {
    const key = Object.keys(colorStep)[0];
    const value = colorStep[key];
    tokens[key] = { value };
  }

  return tokens;
}

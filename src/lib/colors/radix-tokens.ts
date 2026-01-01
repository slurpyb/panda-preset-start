/**
 * Radix Color Token Generation
 *
 * Creates PandaCSS tokens from Radix color scales with support for:
 * - 12-step color scales (1-12)
 * - Alpha variants (a1-a12)
 * - Contrast and surface colors
 * - Light/dark mode separation
 */

import type { Token, Recursive } from "@pandacss/types";
import type { CreateRadixTokensOptions } from "./types.ts";

/**
 * Creates a single token definition
 */
export function createToken(
  name: string | number,
  value: string
): Recursive<Token<string>> {
  return { [name]: { value } };
}

/**
 * Creates color tokens from a Radix palette
 *
 * @param options - Token creation options
 * @returns Recursive token structure for the given appearance mode
 *
 * @example
 * ```ts
 * const lightTokens = createColorTokens({
 *   appearance: "light",
 *   scale: lightPalette.accentScale,
 *   alpha: lightPalette.accentScaleAlpha,
 *   contrast: lightPalette.accentContrast,
 *   surface: lightPalette.accentSurface,
 * });
 * // Returns: { light: { "1": { value: "#..." }, "2": { value: "#..." }, ... } }
 * ```
 */
export function createColorTokens(
  options: CreateRadixTokensOptions
): Recursive<Token<string>> {
  const {
    appearance,
    scale,
    alpha,
    contrast,
    surface,
  } = options;

  const tokens: Recursive<Token<string>> = {};

  // Add scale tokens (1-12)
  scale.forEach((value, idx) => {
    Object.assign(tokens, createToken(idx + 1, value));
  });

  // Add alpha tokens (a1-a12)
  alpha.forEach((value, idx) => {
    Object.assign(tokens, createToken(`a${idx + 1}`, value));
  });

  // Add contrast token if provided
  if (contrast) {
    Object.assign(tokens, createToken("contrast", contrast));
  }

  // Add surface token
  if (surface) {
    Object.assign(tokens, createToken("surface", surface));
  }

  return { [appearance]: tokens };
}

/**
 * Base color tokens for black and white with alpha variants
 */
export const baseColorTokens = {
  current: { value: "currentColor" },
  black: {
    DEFAULT: { value: "#000000" },
    a1: { value: "rgba(0, 0, 0, 0.05)" },
    a2: { value: "rgba(0, 0, 0, 0.1)" },
    a3: { value: "rgba(0, 0, 0, 0.15)" },
    a4: { value: "rgba(0, 0, 0, 0.2)" },
    a5: { value: "rgba(0, 0, 0, 0.3)" },
    a6: { value: "rgba(0, 0, 0, 0.4)" },
    a7: { value: "rgba(0, 0, 0, 0.5)" },
    a8: { value: "rgba(0, 0, 0, 0.6)" },
    a9: { value: "rgba(0, 0, 0, 0.7)" },
    a10: { value: "rgba(0, 0, 0, 0.8)" },
    a11: { value: "rgba(0, 0, 0, 0.9)" },
    a12: { value: "rgba(0, 0, 0, 0.95)" },
  },
  white: {
    DEFAULT: { value: "#ffffff" },
    a1: { value: "rgba(255, 255, 255, 0.05)" },
    a2: { value: "rgba(255, 255, 255, 0.1)" },
    a3: { value: "rgba(255, 255, 255, 0.15)" },
    a4: { value: "rgba(255, 255, 255, 0.2)" },
    a5: { value: "rgba(255, 255, 255, 0.3)" },
    a6: { value: "rgba(255, 255, 255, 0.4)" },
    a7: { value: "rgba(255, 255, 255, 0.5)" },
    a8: { value: "rgba(255, 255, 255, 0.6)" },
    a9: { value: "rgba(255, 255, 255, 0.7)" },
    a10: { value: "rgba(255, 255, 255, 0.8)" },
    a11: { value: "rgba(255, 255, 255, 0.9)" },
    a12: { value: "rgba(255, 255, 255, 0.95)" },
  },
  transparent: { value: "rgb(0 0 0 / 0)" },
} as const;

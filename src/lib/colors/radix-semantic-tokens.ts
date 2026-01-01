/**
 * Radix Semantic Token Generation
 *
 * Creates semantic color tokens that reference base Radix color tokens.
 * Provides automatic light/dark mode switching through PandaCSS conditions.
 */

import type { SemanticTokens } from "@pandacss/types";

/**
 * Creates semantic tokens for an accent color scale
 * Maps the 12-step Radix scale to semantic tokens with light/dark mode support
 */
function createSemanticAccentTokens(name: string) {
  return {
    "1": { value: { _light: `{colors.${name}.light.1}`, _dark: `{colors.${name}.dark.1}` } },
    "2": { value: { _light: `{colors.${name}.light.2}`, _dark: `{colors.${name}.dark.2}` } },
    "3": { value: { _light: `{colors.${name}.light.3}`, _dark: `{colors.${name}.dark.3}` } },
    "4": { value: { _light: `{colors.${name}.light.4}`, _dark: `{colors.${name}.dark.4}` } },
    "5": { value: { _light: `{colors.${name}.light.5}`, _dark: `{colors.${name}.dark.5}` } },
    "6": { value: { _light: `{colors.${name}.light.6}`, _dark: `{colors.${name}.dark.6}` } },
    "7": { value: { _light: `{colors.${name}.light.7}`, _dark: `{colors.${name}.dark.7}` } },
    "8": { value: { _light: `{colors.${name}.light.8}`, _dark: `{colors.${name}.dark.8}` } },
    "9": { value: { _light: `{colors.${name}.light.9}`, _dark: `{colors.${name}.dark.9}` } },
    "10": { value: { _light: `{colors.${name}.light.10}`, _dark: `{colors.${name}.dark.10}` } },
    "11": { value: { _light: `{colors.${name}.light.11}`, _dark: `{colors.${name}.dark.11}` } },
    "12": { value: { _light: `{colors.${name}.light.12}`, _dark: `{colors.${name}.dark.12}` } },
    a1: { value: { _light: `{colors.${name}.light.a1}`, _dark: `{colors.${name}.dark.a1}` } },
    a2: { value: { _light: `{colors.${name}.light.a2}`, _dark: `{colors.${name}.dark.a2}` } },
    a3: { value: { _light: `{colors.${name}.light.a3}`, _dark: `{colors.${name}.dark.a3}` } },
    a4: { value: { _light: `{colors.${name}.light.a4}`, _dark: `{colors.${name}.dark.a4}` } },
    a5: { value: { _light: `{colors.${name}.light.a5}`, _dark: `{colors.${name}.dark.a5}` } },
    a6: { value: { _light: `{colors.${name}.light.a6}`, _dark: `{colors.${name}.dark.a6}` } },
    a7: { value: { _light: `{colors.${name}.light.a7}`, _dark: `{colors.${name}.dark.a7}` } },
    a8: { value: { _light: `{colors.${name}.light.a8}`, _dark: `{colors.${name}.dark.a8}` } },
    a9: { value: { _light: `{colors.${name}.light.a9}`, _dark: `{colors.${name}.dark.a9}` } },
    a10: { value: { _light: `{colors.${name}.light.a10}`, _dark: `{colors.${name}.dark.a10}` } },
    a11: { value: { _light: `{colors.${name}.light.a11}`, _dark: `{colors.${name}.dark.a11}` } },
    a12: { value: { _light: `{colors.${name}.light.a12}`, _dark: `{colors.${name}.dark.a12}` } },
    default: { value: { _light: `{colors.${name}.light.9}`, _dark: `{colors.${name}.dark.9}` } },
    emphasized: { value: { _light: `{colors.${name}.light.10}`, _dark: `{colors.${name}.dark.10}` } },
    fg: { value: { _light: "white", _dark: "white" } },
    text: { value: { _light: `{colors.${name}.light.a11}`, _dark: `{colors.${name}.dark.a11}` } },
  };
}

/**
 * Base semantic tokens for gray color scale
 */
const baseGraySemanticTokens = {
  "1": { value: { _light: "{colors.gray.light.1}", _dark: "{colors.gray.dark.1}" } },
  "2": { value: { _light: "{colors.gray.light.2}", _dark: "{colors.gray.dark.2}" } },
  "3": { value: { _light: "{colors.gray.light.3}", _dark: "{colors.gray.dark.3}" } },
  "4": { value: { _light: "{colors.gray.light.4}", _dark: "{colors.gray.dark.4}" } },
  "5": { value: { _light: "{colors.gray.light.5}", _dark: "{colors.gray.dark.5}" } },
  "6": { value: { _light: "{colors.gray.light.6}", _dark: "{colors.gray.dark.6}" } },
  "7": { value: { _light: "{colors.gray.light.7}", _dark: "{colors.gray.dark.7}" } },
  "8": { value: { _light: "{colors.gray.light.8}", _dark: "{colors.gray.dark.8}" } },
  "9": { value: { _light: "{colors.gray.light.9}", _dark: "{colors.gray.dark.9}" } },
  "10": { value: { _light: "{colors.gray.light.10}", _dark: "{colors.gray.dark.10}" } },
  "11": { value: { _light: "{colors.gray.light.11}", _dark: "{colors.gray.dark.11}" } },
  "12": { value: { _light: "{colors.gray.light.12}", _dark: "{colors.gray.dark.12}" } },
  a1: { value: { _light: "{colors.gray.light.a1}", _dark: "{colors.gray.dark.a1}" } },
  a2: { value: { _light: "{colors.gray.light.a2}", _dark: "{colors.gray.dark.a2}" } },
  a3: { value: { _light: "{colors.gray.light.a3}", _dark: "{colors.gray.dark.a3}" } },
  a4: { value: { _light: "{colors.gray.light.a4}", _dark: "{colors.gray.dark.a4}" } },
  a5: { value: { _light: "{colors.gray.light.a5}", _dark: "{colors.gray.dark.a5}" } },
  a6: { value: { _light: "{colors.gray.light.a6}", _dark: "{colors.gray.dark.a6}" } },
  a7: { value: { _light: "{colors.gray.light.a7}", _dark: "{colors.gray.dark.a7}" } },
  a8: { value: { _light: "{colors.gray.light.a8}", _dark: "{colors.gray.dark.a8}" } },
  a9: { value: { _light: "{colors.gray.light.a9}", _dark: "{colors.gray.dark.a9}" } },
  a10: { value: { _light: "{colors.gray.light.a10}", _dark: "{colors.gray.dark.a10}" } },
  a11: { value: { _light: "{colors.gray.light.a11}", _dark: "{colors.gray.dark.a11}" } },
  a12: { value: { _light: "{colors.gray.light.a12}", _dark: "{colors.gray.dark.a12}" } },
  default: { value: { _light: "{colors.gray.light.9}", _dark: "{colors.gray.dark.9}" } },
  emphasized: { value: { _light: "{colors.gray.light.10}", _dark: "{colors.gray.dark.10}" } },
  fg: { value: { _light: "white", _dark: "white" } },
  text: { value: { _light: "{colors.gray.light.12}", _dark: "{colors.gray.dark.12}" } },
};

/**
 * Base semantic tokens for UI elements (background, foreground, border)
 */
export const baseUISemanticTokens = {
  bg: {
    canvas: { value: { _light: "{colors.gray.1}", _dark: "{colors.gray.1}" } },
    default: { value: { _light: "white", _dark: "{colors.gray.2}" } },
    subtle: { value: { _light: "{colors.gray.2}", _dark: "{colors.gray.3}" } },
    muted: { value: { _light: "{colors.gray.3}", _dark: "{colors.gray.4}" } },
    emphasized: { value: { _light: "{colors.gray.4}", _dark: "{colors.gray.5}" } },
    disabled: { value: { _light: "{colors.gray.5}", _dark: "{colors.gray.6}" } },
  },
  fg: {
    default: { value: { _light: "{colors.gray.12}", _dark: "{colors.gray.12}" } },
    muted: { value: { _light: "{colors.gray.11}", _dark: "{colors.gray.11}" } },
    subtle: { value: { _light: "{colors.gray.10}", _dark: "{colors.gray.10}" } },
    disabled: { value: { _light: "{colors.gray.9}", _dark: "{colors.gray.9}" } },
    error: { value: { _light: "{colors.red.9}", _dark: "{colors.red.9}" } },
  },
  border: {
    default: { value: { _light: "{colors.gray.7}", _dark: "{colors.gray.7}" } },
    muted: { value: { _light: "{colors.gray.6}", _dark: "{colors.gray.6}" } },
    subtle: { value: { _light: "{colors.gray.4}", _dark: "{colors.gray.4}" } },
    disabled: { value: { _light: "{colors.gray.5}", _dark: "{colors.gray.5}" } },
    outline: { value: { _light: "{colors.gray.a9}", _dark: "{colors.gray.a9}" } },
    error: { value: { _light: "{colors.red.9}", _dark: "{colors.red.9}" } },
  },
};

/**
 * Creates semantic tokens for accent and gray color scales
 *
 * @param options - Color names for accent and gray
 * @returns Semantic token definitions for both scales
 */
export function createSemanticTokens(options: {
  accentName: string;
  grayName: string;
}): Record<string, SemanticTokens["colors"]> {
  const { accentName } = options;

  return {
    [accentName]: createSemanticAccentTokens(accentName),
    gray: baseGraySemanticTokens,
  };
}

import { defineTokens, type Tokens } from '@pandacss/dev'
import { baseColorTokens } from '../lib/colors/index.ts'

/**
 * Base color tokens
 *
 * These tokens provide foundational colors like black, white, transparent,
 * and currentColor. For accent and gray colors with light/dark mode support,
 * use createRadixColors() to generate a complete color system.
 *
 * @see ../lib/colors for Radix and Rampensau color generation utilities
 */
export const colors: Tokens['colors'] = defineTokens.colors({
  ...baseColorTokens,
});

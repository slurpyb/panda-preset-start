import { type Tokens } from '@pandacss/dev';
import { generateFontSizeTokens } from '../lib/utopia';

/**
 * Fluid font-size tokens using Utopia type scale
 *
 * Default configuration:
 * - Viewport range: 320px → 1240px
 * - Base font size: 18px → 20px
 * - Min type scale: 1.2 (minor third)
 * - Max type scale: 1.25 (major third)
 * - Negative steps: 2 (generates sm, xs)
 * - Positive steps: 5 (generates lg, xl, 2xl, 3xl, 4xl)
 *
 * Uses Tailwind-style labels by default (sm, base, lg, xl, etc.)
 *
 * @see https://utopia.fyi
 */
export const fontSizes: Tokens['fontSizes'] = generateFontSizeTokens();

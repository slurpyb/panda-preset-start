import { type Tokens } from '@pandacss/dev';
import { generateSpacingTokens } from '../lib/utopia';

/**
 * Fluid spacing tokens using Utopia scale
 *
 * Default configuration:
 * - Viewport range: 320px → 1240px
 * - Base size: 18px → 20px
 * - Negative steps: 0.75, 0.5, 0.25 (generates xs, 2xs, 3xs)
 * - Positive steps: 1.5, 2, 3, 4, 6 (generates m, l, xl, 2xl, 3xl)
 *
 * This generates fluid clamp() values that scale smoothly between viewports.
 *
 * @see https://utopia.fyi
 */
export const spacing: Tokens['spacing'] = generateSpacingTokens();


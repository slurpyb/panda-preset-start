/**
 * Utopia calculation helper functions
 * Ported from utopia-core by Trys Mudford
 * @see https://github.com/trys/utopia-core
 */

/**
 * Linear interpolation between two values
 */
export const lerp = (x: number, y: number, a: number): number => x * (1 - a) + y * a;

/**
 * Clamp a value between min and max
 */
export const clamp = (a: number, min: number = 0, max: number = 1): number =>
  Math.min(max, Math.max(min, a));

/**
 * Inverse linear interpolation
 */
export const invlerp = (x: number, y: number, a: number): number =>
  clamp((a - x) / (y - x));

/**
 * Map a value from one range to another
 */
export const range = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  a: number
): number => lerp(x2, y2, invlerp(x1, y1, a));

/**
 * Round a value to 4 decimal places
 */
export const roundValue = (n: number): number =>
  Math.round((n + Number.EPSILON) * 10000) / 10000;

/**
 * Sort numbers in ascending order
 */
export const sortNumberAscending = (a: number, b: number): number =>
  Number(a) - Number(b);

/**
 * Get relative CSS unit based on relativeTo setting
 */
export const getRelativeUnit = (
  relativeTo: 'viewport' | 'viewport-width' | 'container' = 'viewport-width'
): string => {
  const relativeUnits = {
    viewport: 'vi',
    'viewport-width': 'vw',
    container: 'cqi',
  };
  return relativeUnits[relativeTo] || relativeUnits['viewport-width'];
};

/**
 * Utopia space scale calculation functions
 * Ported from utopia-core by Trys Mudford
 * @see https://github.com/trys/utopia-core
 */

import { roundValue, sortNumberAscending } from './helpers';
import { calculateClamp } from './clamp';
import type { UtopiaSpaceConfig, UtopiaSize, UtopiaSpaceScale } from './types';

/**
 * Map step number to space label
 */
function mapStepToLabel(step: number): string {
  if (step === 0) return 's';
  if (step === 1) return 'm';
  if (step === 2) return 'l';
  if (step === 3) return 'xl';
  if (step > 3) return `${step - 2}xl`;
  if (step === -1) return 'xs';
  if (step < 0) return `${Math.abs(step)}xs`;
  return 's';
}

/**
 * Calculate a single space size
 */
function calculateSpaceSize(
  config: UtopiaSpaceConfig,
  multiplier: number,
  step: number
): UtopiaSize {
  const minSize = Math.round(config.minSize * multiplier);
  const maxSize = Math.round(config.maxSize * multiplier);

  return {
    label: mapStepToLabel(step),
    minSize: roundValue(minSize),
    maxSize: roundValue(maxSize),
    multiplier,
    clamp: calculateClamp({
      minSize,
      maxSize,
      minWidth: config.minWidth,
      maxWidth: config.maxWidth,
      relativeTo: config.relativeTo,
    }),
    clampPx: calculateClamp({
      minSize,
      maxSize,
      minWidth: config.minWidth,
      maxWidth: config.maxWidth,
      relativeTo: config.relativeTo,
      usePx: true,
    }),
  };
}

/**
 * Calculate one-up pairs (adjacent sizes like s-m, m-l, etc.)
 */
function calculateOneUpPairs(
  config: UtopiaSpaceConfig,
  sizes: UtopiaSize[]
): UtopiaSize[] {
  return [...sizes]
    .reverse()
    .map((size, i, arr) => {
      if (!i) return null;
      const prev = arr[i - 1];
      return {
        label: `${prev.label}-${size.label}`,
        minSize: prev.minSize,
        maxSize: size.maxSize,
        multiplier: 0, // N/A for pairs
        clamp: calculateClamp({
          minSize: prev.minSize,
          maxSize: size.maxSize,
          minWidth: config.minWidth,
          maxWidth: config.maxWidth,
          relativeTo: config.relativeTo,
        }),
        clampPx: calculateClamp({
          minSize: prev.minSize,
          maxSize: size.maxSize,
          minWidth: config.minWidth,
          maxWidth: config.maxWidth,
          relativeTo: config.relativeTo,
          usePx: true,
        }),
      };
    })
    .filter((size): size is UtopiaSize => !!size);
}

/**
 * Calculate custom size pairs (like s-l, 2xl-4xl, etc.)
 */
function calculateCustomPairs(
  config: UtopiaSpaceConfig,
  sizes: UtopiaSize[]
): UtopiaSize[] {
  return (config.customSizes || [])
    .map((label) => {
      const [keyA, keyB] = label.split('-');
      if (!keyA || !keyB) return null;

      const a = sizes.find((x) => x.label === keyA);
      const b = sizes.find((x) => x.label === keyB);
      if (!a || !b) return null;

      return {
        label: `${keyA}-${keyB}`,
        minSize: a.minSize,
        maxSize: b.maxSize,
        multiplier: 0, // N/A for pairs
        clamp: calculateClamp({
          minWidth: config.minWidth,
          maxWidth: config.maxWidth,
          minSize: a.minSize,
          maxSize: b.maxSize,
          relativeTo: config.relativeTo,
        }),
        clampPx: calculateClamp({
          minWidth: config.minWidth,
          maxWidth: config.maxWidth,
          minSize: a.minSize,
          maxSize: b.maxSize,
          relativeTo: config.relativeTo,
          usePx: true,
        }),
      };
    })
    .filter((size): size is UtopiaSize => !!size);
}

/**
 * Calculate a complete fluid space scale
 *
 * @example
 * ```ts
 * calculateSpaceScale({
 *   minWidth: 320,
 *   maxWidth: 1240,
 *   minSize: 18,
 *   maxSize: 20,
 *   positiveSteps: [1.5, 2, 3, 4, 6],
 *   negativeSteps: [0.75, 0.5, 0.25],
 *   customSizes: ['s-l', '2xl-4xl'],
 * });
 * // Returns { sizes: [...], oneUpPairs: [...], customPairs: [...] }
 * ```
 */
export function calculateSpaceScale(config: UtopiaSpaceConfig): UtopiaSpaceScale {
  const positiveSteps = [...(config.positiveSteps || [])]
    .sort(sortNumberAscending)
    .map((multiplier, i) => calculateSpaceSize(config, multiplier, i + 1))
    .reverse();

  const negativeSteps = [...(config.negativeSteps || [])]
    .sort(sortNumberAscending)
    .reverse()
    .map((multiplier, i) => calculateSpaceSize(config, multiplier, -1 * (i + 1)));

  const sizes = [
    ...positiveSteps,
    calculateSpaceSize(config, 1, 0),
    ...negativeSteps,
  ];

  const oneUpPairs = calculateOneUpPairs(config, sizes);
  const customPairs = calculateCustomPairs(config, sizes);

  return {
    sizes,
    oneUpPairs,
    customPairs,
  };
}

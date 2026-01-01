/**
 * Utopia type scale calculation functions
 * Ported from utopia-core by Trys Mudford
 * @see https://github.com/trys/utopia-core
 */

import { range, roundValue } from './helpers';
import { calculateClamp, checkWCAG } from './clamp';
import type {
  UtopiaTypeConfig,
  UtopiaStep,
  UtopiaLabelStyle,
} from './types';

/**
 * Calculate font size for a specific step at a given viewport
 */
function calculateTypeSize(
  config: UtopiaTypeConfig,
  viewport: number,
  step: number
): number {
  const scale = range(
    config.minWidth,
    config.maxWidth,
    config.minTypeScale,
    config.maxTypeScale,
    viewport
  );
  const fontSize = range(
    config.minWidth,
    config.maxWidth,
    config.minFontSize,
    config.maxFontSize,
    viewport
  );
  return fontSize * Math.pow(scale, step);
}

/**
 * Map step number to label based on label style
 */
function mapStepToLabel(
  step: number,
  labelGroup: UtopiaLabelStyle = 'utopia'
): string {
  if (labelGroup === 'utopia') return step.toString();

  if (step < -2) return `${-1 * (step + 1)}xs`;
  if (step === -2) return 'xs';

  if (labelGroup === 'tailwind') {
    if (step === -1) return 'sm';
    if (step === 0) return 'base';
    if (step === 1) return 'lg';
  }

  if (labelGroup === 'tshirt') {
    if (step === -1) return 's';
    if (step === 0) return 'm';
    if (step === 1) return 'l';
  }

  if (step === 2) return 'xl';
  if (step > 2) return `${step - 1}xl`;

  return step.toString();
}

/**
 * Calculate a single type scale step
 */
function calculateTypeStep(config: UtopiaTypeConfig, step: number): UtopiaStep {
  const minFontSize = calculateTypeSize(config, config.minWidth, step);
  const maxFontSize = calculateTypeSize(config, config.maxWidth, step);
  const wcag = checkWCAG({
    min: minFontSize,
    max: maxFontSize,
    minWidth: config.minWidth,
    maxWidth: config.maxWidth,
  });

  return {
    step,
    label: mapStepToLabel(step, config.labelStyle),
    minFontSize: roundValue(minFontSize),
    maxFontSize: roundValue(maxFontSize),
    wcagViolation: wcag?.length
      ? {
          from: Math.round(wcag[0]),
          to: Math.round(wcag[1]),
        }
      : null,
    clamp: calculateClamp({
      minSize: minFontSize,
      maxSize: maxFontSize,
      minWidth: config.minWidth,
      maxWidth: config.maxWidth,
      relativeTo: config.relativeTo,
    }),
  };
}

/**
 * Calculate a complete fluid type scale
 *
 * @example
 * ```ts
 * calculateTypeScale({
 *   minWidth: 320,
 *   maxWidth: 1240,
 *   minFontSize: 18,
 *   maxFontSize: 20,
 *   minTypeScale: 1.2,
 *   maxTypeScale: 1.25,
 *   positiveSteps: 5,
 *   negativeSteps: 2,
 *   labelStyle: 'tailwind',
 * });
 * // Returns array of UtopiaStep objects from 5 (4xl) down to -2 (xs)
 * ```
 */
export function calculateTypeScale(config: UtopiaTypeConfig): UtopiaStep[] {
  const positiveSteps = Array.from({ length: config.positiveSteps || 0 })
    .map((_, i) => calculateTypeStep(config, i + 1))
    .reverse();

  const negativeSteps = Array.from({ length: config.negativeSteps || 0 }).map(
    (_, i) => calculateTypeStep(config, -1 * (i + 1))
  );

  return [...positiveSteps, calculateTypeStep(config, 0), ...negativeSteps];
}

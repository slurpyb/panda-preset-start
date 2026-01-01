/**
 * Utopia token generators for PandaCSS
 * Generates fluid spacing and font-size tokens from Utopia configurations
 */

import { defineTokens, type Tokens } from '@pandacss/dev';
import { calculateSpaceScale } from './space-scale';
import { calculateTypeScale } from './type-scale';
import type {
  UtopiaPresetConfig,
  UtopiaSpaceScale,
  UtopiaStep,
  ResolvedUtopiaConfig,
} from './types';
import { defaultUtopiaConfig } from './types';

/**
 * Merge user config with defaults
 */
function mergeConfig(config?: UtopiaPresetConfig): ResolvedUtopiaConfig {
  return {
    minWidth: config?.minWidth ?? defaultUtopiaConfig.minWidth,
    maxWidth: config?.maxWidth ?? defaultUtopiaConfig.maxWidth,
    type: {
      minFontSize: config?.type?.minFontSize ?? defaultUtopiaConfig.type.minFontSize,
      maxFontSize: config?.type?.maxFontSize ?? defaultUtopiaConfig.type.maxFontSize,
      minTypeScale: config?.type?.minTypeScale ?? defaultUtopiaConfig.type.minTypeScale,
      maxTypeScale: config?.type?.maxTypeScale ?? defaultUtopiaConfig.type.maxTypeScale,
      negativeSteps: config?.type?.negativeSteps ?? defaultUtopiaConfig.type.negativeSteps,
      positiveSteps: config?.type?.positiveSteps ?? defaultUtopiaConfig.type.positiveSteps,
      labelStyle: config?.type?.labelStyle ?? defaultUtopiaConfig.type.labelStyle,
    },
    space: {
      minSize: config?.space?.minSize ?? defaultUtopiaConfig.space.minSize,
      maxSize: config?.space?.maxSize ?? defaultUtopiaConfig.space.maxSize,
      negativeSteps: config?.space?.negativeSteps ?? defaultUtopiaConfig.space.negativeSteps,
      positiveSteps: config?.space?.positiveSteps ?? defaultUtopiaConfig.space.positiveSteps,
      customSizes: config?.space?.customSizes ?? defaultUtopiaConfig.space.customSizes,
    },
    relativeTo: config?.relativeTo ?? defaultUtopiaConfig.relativeTo,
    includeOneUpPairs: config?.includeOneUpPairs ?? defaultUtopiaConfig.includeOneUpPairs,
    includeCustomPairs: config?.includeCustomPairs ?? defaultUtopiaConfig.includeCustomPairs,
  };
}

/**
 * Generate fluid spacing tokens from Utopia configuration
 *
 * @example
 * ```ts
 * const spacing = generateSpacingTokens({
 *   minWidth: 320,
 *   maxWidth: 1240,
 *   space: {
 *     minSize: 18,
 *     maxSize: 20,
 *     positiveSteps: [1.5, 2, 3, 4, 6],
 *     negativeSteps: [0.75, 0.5, 0.25],
 *   },
 * });
 * ```
 */
export function generateSpacingTokens(
  config?: UtopiaPresetConfig
): Tokens['spacing'] {
  const mergedConfig = mergeConfig(config);

  const spaceScale = calculateSpaceScale({
    minWidth: mergedConfig.minWidth,
    maxWidth: mergedConfig.maxWidth,
    minSize: mergedConfig.space.minSize,
    maxSize: mergedConfig.space.maxSize,
    positiveSteps: mergedConfig.space.positiveSteps,
    negativeSteps: mergedConfig.space.negativeSteps,
    customSizes: mergedConfig.space.customSizes,
    relativeTo: mergedConfig.relativeTo,
  });

  const tokens: Record<string, { value: string; description?: string }> = {};

  // Add individual sizes
  for (const size of spaceScale.sizes) {
    tokens[size.label] = {
      value: size.clamp,
      description: `Fluid space: ${size.minSize}px → ${size.maxSize}px (${size.multiplier}x base)`,
    };
  }

  // Add one-up pairs if enabled
  if (mergedConfig.includeOneUpPairs) {
    for (const pair of spaceScale.oneUpPairs) {
      tokens[pair.label] = {
        value: pair.clamp,
        description: `Fluid space pair: ${pair.minSize}px → ${pair.maxSize}px`,
      };
    }
  }

  // Add custom pairs if enabled
  if (mergedConfig.includeCustomPairs) {
    for (const pair of spaceScale.customPairs) {
      tokens[pair.label] = {
        value: pair.clamp,
        description: `Custom fluid space pair: ${pair.minSize}px → ${pair.maxSize}px`,
      };
    }
  }

  return defineTokens.spacing(tokens);
}

/**
 * Generate fluid font-size tokens from Utopia configuration
 *
 * @example
 * ```ts
 * const fontSizes = generateFontSizeTokens({
 *   minWidth: 320,
 *   maxWidth: 1240,
 *   type: {
 *     minFontSize: 18,
 *     maxFontSize: 20,
 *     minTypeScale: 1.2,
 *     maxTypeScale: 1.25,
 *     positiveSteps: 5,
 *     negativeSteps: 2,
 *     labelStyle: 'tailwind',
 *   },
 * });
 * ```
 */
export function generateFontSizeTokens(
  config?: UtopiaPresetConfig
): Tokens['fontSizes'] {
  const mergedConfig = mergeConfig(config);

  const typeScale = calculateTypeScale({
    minWidth: mergedConfig.minWidth,
    maxWidth: mergedConfig.maxWidth,
    minFontSize: mergedConfig.type.minFontSize,
    maxFontSize: mergedConfig.type.maxFontSize,
    minTypeScale: mergedConfig.type.minTypeScale,
    maxTypeScale: mergedConfig.type.maxTypeScale,
    positiveSteps: mergedConfig.type.positiveSteps,
    negativeSteps: mergedConfig.type.negativeSteps,
    relativeTo: mergedConfig.relativeTo,
    labelStyle: mergedConfig.type.labelStyle,
  });

  const tokens: Record<string, { value: string; description?: string }> = {};

  for (const step of typeScale) {
    const wcagWarning = step.wcagViolation
      ? ` ⚠️ WCAG 1.4.4 violation: ${step.wcagViolation.from}px-${step.wcagViolation.to}px`
      : '';

    tokens[step.label] = {
      value: step.clamp,
      description: `Fluid type: ${step.minFontSize}px → ${step.maxFontSize}px (step ${step.step})${wcagWarning}`,
    };
  }

  return defineTokens.fontSizes(tokens);
}

/**
 * Get the raw calculated space scale (for debugging or custom use)
 */
export function getSpaceScale(config?: UtopiaPresetConfig): UtopiaSpaceScale {
  const mergedConfig = mergeConfig(config);

  return calculateSpaceScale({
    minWidth: mergedConfig.minWidth,
    maxWidth: mergedConfig.maxWidth,
    minSize: mergedConfig.space.minSize,
    maxSize: mergedConfig.space.maxSize,
    positiveSteps: mergedConfig.space.positiveSteps,
    negativeSteps: mergedConfig.space.negativeSteps,
    customSizes: mergedConfig.space.customSizes,
    relativeTo: mergedConfig.relativeTo,
  });
}

/**
 * Get the raw calculated type scale (for debugging or custom use)
 */
export function getTypeScale(config?: UtopiaPresetConfig): UtopiaStep[] {
  const mergedConfig = mergeConfig(config);

  return calculateTypeScale({
    minWidth: mergedConfig.minWidth,
    maxWidth: mergedConfig.maxWidth,
    minFontSize: mergedConfig.type.minFontSize,
    maxFontSize: mergedConfig.type.maxFontSize,
    minTypeScale: mergedConfig.type.minTypeScale,
    maxTypeScale: mergedConfig.type.maxTypeScale,
    positiveSteps: mergedConfig.type.positiveSteps,
    negativeSteps: mergedConfig.type.negativeSteps,
    relativeTo: mergedConfig.relativeTo,
    labelStyle: mergedConfig.type.labelStyle,
  });
}

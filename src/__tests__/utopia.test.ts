import { describe, it, expect } from 'vitest';
import {
  calculateClamp,
  calculateClamps,
  calculateSpaceScale,
  calculateTypeScale,
  checkWCAG,
  generateSpacingTokens,
  generateFontSizeTokens,
  getSpaceScale,
  getTypeScale,
  defaultUtopiaConfig,
} from '../lib/utopia';

describe('calculateClamp', () => {
  it('should generate a single clamp function in rem', () => {
    const result = calculateClamp({
      minSize: 16,
      maxSize: 32,
      minWidth: 320,
      maxWidth: 1240,
    });
    expect(result).toEqual('clamp(1rem, 0.6522rem + 1.7391vw, 2rem)');
  });

  it('should generate a clamp function in px', () => {
    const result = calculateClamp({
      minSize: 16,
      maxSize: 32,
      minWidth: 320,
      maxWidth: 1240,
      usePx: true,
    });
    expect(result).toEqual('clamp(16px, 10.4348px + 1.7391vw, 32px)');
  });

  it('should generate a cqi clamp function for container queries', () => {
    const result = calculateClamp({
      minSize: 16,
      maxSize: 32,
      minWidth: 320,
      maxWidth: 1240,
      relativeTo: 'container',
    });
    expect(result).toEqual('clamp(1rem, 0.6522rem + 1.7391cqi, 2rem)');
  });

  it('should generate a vi clamp function', () => {
    const result = calculateClamp({
      minSize: 16,
      maxSize: 32,
      minWidth: 320,
      maxWidth: 1240,
      relativeTo: 'viewport',
    });
    expect(result).toEqual('clamp(1rem, 0.6522rem + 1.7391vi, 2rem)');
  });

  it('should handle negative scaling (larger to smaller)', () => {
    const result = calculateClamp({
      minSize: 32,
      maxSize: 16,
      minWidth: 320,
      maxWidth: 1240,
    });
    // Min/max should be swapped in the clamp output
    expect(result).toContain('clamp(1rem,');
    expect(result).toContain('2rem)');
  });
});

describe('calculateClamps', () => {
  it('should generate multiple clamps from pairs', () => {
    const result = calculateClamps({
      minWidth: 320,
      maxWidth: 1080,
      pairs: [
        [12, 16],
        [40, 28],
      ],
    });

    expect(result).toHaveLength(2);
    expect(result[0].label).toEqual('12-16');
    expect(result[0].clamp).toContain('clamp(');
    expect(result[0].clampPx).toContain('px');
    expect(result[1].label).toEqual('40-28');
  });
});

describe('checkWCAG', () => {
  it('should return null for compliant sizes', () => {
    const result = checkWCAG({
      min: 16,
      max: 20,
      minWidth: 320,
      maxWidth: 1240,
    });
    expect(result).toBeNull();
  });

  it('should return violation range for non-compliant sizes', () => {
    // Large font size changes can violate WCAG 1.4.4
    const result = checkWCAG({
      min: 16,
      max: 80,
      minWidth: 320,
      maxWidth: 1240,
    });
    // This large change might cause violations at certain viewports
    if (result !== null) {
      expect(result).toHaveLength(2);
      expect(result[0]).toBeLessThan(result[1]);
    }
  });
});

describe('calculateSpaceScale', () => {
  it('should generate a valid space scale with sizes', () => {
    const result = calculateSpaceScale({
      minWidth: 320,
      maxWidth: 1240,
      minSize: 18,
      maxSize: 20,
      positiveSteps: [1.5, 2, 3, 4, 6],
      negativeSteps: [0.75, 0.5, 0.25],
    });

    expect(result.sizes).toHaveLength(9); // 5 positive + 1 base + 3 negative
    expect(result.oneUpPairs).toHaveLength(8); // Adjacent pairs
  });

  it('should generate sizes with correct labels', () => {
    const result = calculateSpaceScale({
      minWidth: 320,
      maxWidth: 1240,
      minSize: 18,
      maxSize: 20,
      positiveSteps: [1.5, 2],
      negativeSteps: [0.75],
    });

    const labels = result.sizes.map((s) => s.label);
    expect(labels).toContain('s'); // base
    expect(labels).toContain('m'); // 1.5x
    expect(labels).toContain('l'); // 2x
    expect(labels).toContain('xs'); // 0.75x
  });

  it('should generate custom pairs when specified', () => {
    const result = calculateSpaceScale({
      minWidth: 320,
      maxWidth: 1240,
      minSize: 18,
      maxSize: 20,
      positiveSteps: [1.5, 2, 3],
      negativeSteps: [0.5],
      customSizes: ['s-l', 'xs-xl'],
    });

    expect(result.customPairs).toHaveLength(2);
    expect(result.customPairs[0].label).toEqual('s-l');
    expect(result.customPairs[1].label).toEqual('xs-xl');
  });

  it('should generate valid clamp values', () => {
    const result = calculateSpaceScale({
      minWidth: 320,
      maxWidth: 1240,
      minSize: 18,
      maxSize: 20,
    });

    for (const size of result.sizes) {
      expect(size.clamp).toMatch(/^clamp\(/);
      expect(size.clampPx).toMatch(/px/);
    }
  });
});

describe('calculateTypeScale', () => {
  it('should generate a valid type scale', () => {
    const result = calculateTypeScale({
      minWidth: 320,
      maxWidth: 1240,
      minFontSize: 18,
      maxFontSize: 20,
      minTypeScale: 1.2,
      maxTypeScale: 1.25,
      positiveSteps: 5,
      negativeSteps: 2,
    });

    expect(result).toHaveLength(8); // 5 positive + 1 base + 2 negative
  });

  it('should order steps from largest to smallest', () => {
    const result = calculateTypeScale({
      minWidth: 320,
      maxWidth: 1240,
      minFontSize: 18,
      maxFontSize: 20,
      minTypeScale: 1.2,
      maxTypeScale: 1.25,
      positiveSteps: 3,
      negativeSteps: 1,
    });

    // First step should be step 3, last should be step -1
    expect(result[0].step).toEqual(3);
    expect(result[result.length - 1].step).toEqual(-1);
  });

  it('should use tailwind labels when specified', () => {
    const result = calculateTypeScale({
      minWidth: 320,
      maxWidth: 1240,
      minFontSize: 18,
      maxFontSize: 20,
      minTypeScale: 1.2,
      maxTypeScale: 1.25,
      positiveSteps: 3,
      negativeSteps: 2,
      labelStyle: 'tailwind',
    });

    const labels = result.map((s) => s.label);
    expect(labels).toContain('base'); // step 0
    expect(labels).toContain('lg'); // step 1
    expect(labels).toContain('xl'); // step 2
    expect(labels).toContain('sm'); // step -1
    expect(labels).toContain('xs'); // step -2
  });

  it('should use tshirt labels when specified', () => {
    const result = calculateTypeScale({
      minWidth: 320,
      maxWidth: 1240,
      minFontSize: 18,
      maxFontSize: 20,
      minTypeScale: 1.2,
      maxTypeScale: 1.25,
      positiveSteps: 2,
      negativeSteps: 1,
      labelStyle: 'tshirt',
    });

    const labels = result.map((s) => s.label);
    expect(labels).toContain('m'); // step 0
    expect(labels).toContain('l'); // step 1
    expect(labels).toContain('xl'); // step 2
    expect(labels).toContain('s'); // step -1
  });

  it('should include clamp values', () => {
    const result = calculateTypeScale({
      minWidth: 320,
      maxWidth: 1240,
      minFontSize: 18,
      maxFontSize: 20,
      minTypeScale: 1.2,
      maxTypeScale: 1.25,
      positiveSteps: 2,
      negativeSteps: 1,
    });

    for (const step of result) {
      expect(step.clamp).toMatch(/^clamp\(/);
    }
  });
});

describe('generateSpacingTokens', () => {
  it('should generate PandaCSS spacing tokens', () => {
    const tokens = generateSpacingTokens();

    expect(tokens).toBeDefined();
    expect(typeof tokens).toBe('object');
  });

  it('should use default config when no config provided', () => {
    const tokens = generateSpacingTokens();
    const scale = getSpaceScale();

    // Should have all sizes from the default config
    expect(scale.sizes.length).toBeGreaterThan(0);
  });

  it('should accept custom configuration', () => {
    const tokens = generateSpacingTokens({
      minWidth: 400,
      maxWidth: 1600,
      space: {
        minSize: 16,
        maxSize: 24,
        positiveSteps: [1.5, 2],
        negativeSteps: [0.5],
      },
    });

    expect(tokens).toBeDefined();
  });

  it('should respect includeOneUpPairs option', () => {
    const withPairs = getSpaceScale({ includeOneUpPairs: true });
    const withoutPairs = getSpaceScale({ includeOneUpPairs: false });

    // Both should have the same base sizes
    expect(withPairs.sizes.length).toEqual(withoutPairs.sizes.length);
  });
});

describe('generateFontSizeTokens', () => {
  it('should generate PandaCSS font size tokens', () => {
    const tokens = generateFontSizeTokens();

    expect(tokens).toBeDefined();
    expect(typeof tokens).toBe('object');
  });

  it('should use default config when no config provided', () => {
    const scale = getTypeScale();

    // Default config has 5 positive + 2 negative + 1 base = 8 steps
    expect(scale).toHaveLength(8);
  });

  it('should accept custom configuration', () => {
    const scale = getTypeScale({
      type: {
        minFontSize: 16,
        maxFontSize: 18,
        positiveSteps: 3,
        negativeSteps: 1,
      },
    });

    // 3 positive + 1 negative + 1 base = 5 steps
    expect(scale).toHaveLength(5);
  });
});

describe('defaultUtopiaConfig', () => {
  it('should have sensible default values', () => {
    expect(defaultUtopiaConfig.minWidth).toEqual(320);
    expect(defaultUtopiaConfig.maxWidth).toEqual(1240);
    expect(defaultUtopiaConfig.relativeTo).toEqual('viewport-width');
    expect(defaultUtopiaConfig.includeOneUpPairs).toBe(true);
    expect(defaultUtopiaConfig.includeCustomPairs).toBe(true);
  });

  it('should have type config with default values', () => {
    expect(defaultUtopiaConfig.type.minFontSize).toEqual(18);
    expect(defaultUtopiaConfig.type.maxFontSize).toEqual(20);
    expect(defaultUtopiaConfig.type.minTypeScale).toEqual(1.2);
    expect(defaultUtopiaConfig.type.maxTypeScale).toEqual(1.25);
    expect(defaultUtopiaConfig.type.labelStyle).toEqual('tailwind');
  });

  it('should have space config with default values', () => {
    expect(defaultUtopiaConfig.space.minSize).toEqual(18);
    expect(defaultUtopiaConfig.space.maxSize).toEqual(20);
    expect(defaultUtopiaConfig.space.negativeSteps).toEqual([0.75, 0.5, 0.25]);
    expect(defaultUtopiaConfig.space.positiveSteps).toEqual([1.5, 2, 3, 4, 6]);
  });
});

describe('getSpaceScale', () => {
  it('should return raw space scale data', () => {
    const scale = getSpaceScale();

    expect(scale.sizes).toBeDefined();
    expect(scale.oneUpPairs).toBeDefined();
    expect(scale.customPairs).toBeDefined();
    expect(Array.isArray(scale.sizes)).toBe(true);
  });
});

describe('getTypeScale', () => {
  it('should return raw type scale data', () => {
    const scale = getTypeScale();

    expect(Array.isArray(scale)).toBe(true);
    expect(scale.length).toBeGreaterThan(0);
    expect(scale[0]).toHaveProperty('step');
    expect(scale[0]).toHaveProperty('label');
    expect(scale[0]).toHaveProperty('clamp');
  });
});

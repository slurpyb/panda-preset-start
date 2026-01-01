import { describe, it, expect } from 'vitest'
import { preset, createPreset } from '../index'
import { definePreset } from '@pandacss/dev'
import * as tokens from '../tokens/index'
import * as semanticTokens from '../semantic-tokens/index'
import {
  createRadixColors,
  colorRamp,
  createRampensauTokens,
  defaultRadixConfig,
} from '../lib/colors/index'
import {
  calculateClamp,
  calculateSpaceScale,
  calculateTypeScale,
  generateSpacingTokens,
  generateFontSizeTokens,
  defaultUtopiaConfig,
} from '../lib/utopia/index'

describe('Integration tests', () => {
  describe('Preset integration', () => {
    it('should integrate all modules correctly', () => {
      expect(preset).toBeDefined()
      expect(preset.name).toBe('@slurpyb/preset-utopia')
      expect(preset.theme).toBeDefined()
    })

    it('should include color tokens', () => {
      const presetTokens = preset.theme?.extend?.tokens

      expect(presetTokens).toHaveProperty('colors')
    })

    it('should include semantic color tokens', () => {
      const presetSemanticTokens = preset.theme?.extend?.semanticTokens

      expect(presetSemanticTokens).toHaveProperty('colors')
    })

    it('should include fluid spacing tokens', () => {
      const presetTokens = preset.theme?.extend?.tokens

      expect(presetTokens).toHaveProperty('spacing')
      const spacing = presetTokens?.spacing as Record<string, { value: string }>
      expect(spacing.s.value).toContain('clamp(')
    })

    it('should include fluid font size tokens', () => {
      const presetTokens = preset.theme?.extend?.tokens

      expect(presetTokens).toHaveProperty('fontSizes')
      const fontSizes = presetTokens?.fontSizes as Record<string, { value: string }>
      expect(fontSizes.base.value).toContain('clamp(')
    })
  })

  describe('Cross-module compatibility', () => {
    it('should work with other presets', () => {
      const otherPreset = definePreset({
        name: 'other-preset',
        theme: {
          extend: {
            tokens: {
              colors: {
                custom: { value: '#000' },
              },
            },
          },
        },
      })

      const config = {
        presets: [preset, otherPreset],
      }

      expect(config.presets).toHaveLength(2)
      expect(config.presets[0]).toBe(preset)
      expect(config.presets[1]).toBe(otherPreset)
    })

    it('should allow preset composition', () => {
      const composedPreset = definePreset({
        ...preset,
        name: 'composed-preset',
        theme: {
          ...preset.theme,
          extend: {
            ...preset.theme?.extend,
            tokens: {
              ...preset.theme?.extend?.tokens,
              colors: {
                ...preset.theme?.extend?.tokens?.colors,
                additionalColor: { value: '#ff0000' },
              },
            },
          },
        },
      })

      expect(composedPreset.name).toBe('composed-preset')
      expect(composedPreset.theme?.extend?.tokens?.colors).toHaveProperty('additionalColor')
    })
  })

  describe('Color generation integration', () => {
    it('should generate Radix colors correctly', () => {
      const colors = createRadixColors({
        accentColor: { name: 'brand', light: '#6366f1', dark: '#818cf8' },
        grayColor: { name: 'gray', light: '#64748b', dark: '#94a3b8' },
        backgroundColor: { name: 'canvas', light: '#ffffff', dark: '#0a0a0a' },
      })

      expect(colors).toHaveProperty('tokens')
      expect(colors).toHaveProperty('semanticTokens')
      expect(colors.tokens).toHaveProperty('brand')
      expect(colors.tokens).toHaveProperty('gray')
      expect(colors.tokens).toHaveProperty('canvas')
    })

    it('should generate Rampensau color ramps', () => {
      const ramp = colorRamp({
        count: 10,
        hue: { start: 220, cycles: 0.2, center: 0.5 },
        saturation: { min: 0.3, max: 0.8 },
        lightness: { min: 0.15, max: 0.9 },
      })

      expect(ramp).toHaveLength(10)
      expect(ramp[0]).toHaveProperty('50')
      expect(ramp[1]).toHaveProperty('100')
    })

    it('should create Rampensau tokens', () => {
      const tokens = createRampensauTokens({
        themeName: 'custom',
        palette: {
          primary: {
            hue: { start: 220, cycles: 0.2, center: 0.5 },
            saturation: { min: 0.3, max: 0.8 },
            lightness: { min: 0.15, max: 0.9 },
          },
        },
      })

      expect(tokens).toHaveProperty('custom')
      expect(tokens.custom.tokens.colors).toHaveProperty('primary')
    })

    it('should use default Radix config', () => {
      expect(defaultRadixConfig).toHaveProperty('accentColor')
      expect(defaultRadixConfig).toHaveProperty('grayColor')
      expect(defaultRadixConfig).toHaveProperty('backgroundColor')
    })
  })

  describe('Utopia integration', () => {
    it('should generate fluid spacing tokens', () => {
      const spacing = generateSpacingTokens()

      expect(spacing).toBeDefined()
      expect(typeof spacing).toBe('object')
    })

    it('should generate fluid font size tokens', () => {
      const fontSizes = generateFontSizeTokens()

      expect(fontSizes).toBeDefined()
      expect(typeof fontSizes).toBe('object')
    })

    it('should calculate clamp values', () => {
      const clamp = calculateClamp({
        minWidth: 320,
        maxWidth: 1240,
        minSize: 16,
        maxSize: 32,
      })

      expect(clamp).toContain('clamp(')
      expect(clamp).toContain('rem')
      expect(clamp).toContain('vw')
    })

    it('should calculate space scale', () => {
      const scale = calculateSpaceScale({
        minWidth: 320,
        maxWidth: 1240,
        minSize: 18,
        maxSize: 20,
        positiveSteps: [1.5, 2, 3],
        negativeSteps: [0.75, 0.5],
      })

      expect(scale.sizes).toHaveLength(6) // 3 positive + 1 base + 2 negative
      expect(scale.oneUpPairs).toBeDefined()
    })

    it('should calculate type scale', () => {
      const scale = calculateTypeScale({
        minWidth: 320,
        maxWidth: 1240,
        minFontSize: 18,
        maxFontSize: 20,
        minTypeScale: 1.2,
        maxTypeScale: 1.25,
        positiveSteps: 3,
        negativeSteps: 2,
      })

      expect(scale).toHaveLength(6) // 3 positive + 1 base + 2 negative
    })

    it('should have sensible default configuration', () => {
      expect(defaultUtopiaConfig.minWidth).toBe(320)
      expect(defaultUtopiaConfig.maxWidth).toBe(1240)
      expect(defaultUtopiaConfig.type.labelStyle).toBe('tailwind')
    })
  })

  describe('Token module exports', () => {
    it('should export all token categories', () => {
      expect(tokens).toHaveProperty('colors')
      expect(tokens).toHaveProperty('spacing')
      expect(tokens).toHaveProperty('sizes')
      expect(tokens).toHaveProperty('fonts')
      expect(tokens).toHaveProperty('fontSizes')
      expect(tokens).toHaveProperty('fontWeights')
    })

    it('should export all semantic token categories', () => {
      expect(semanticTokens).toHaveProperty('colors')
      expect(semanticTokens).toHaveProperty('spacing')
      expect(semanticTokens).toHaveProperty('sizes')
    })
  })

  describe('Runtime behavior', () => {
    it('should not throw during preset creation', () => {
      expect(() => createPreset({ name: 'test' })).not.toThrow()
    })

    it('should not throw with custom Utopia configuration', () => {
      expect(() =>
        createPreset({
          name: 'test',
          utopia: {
            minWidth: 400,
            maxWidth: 1600,
            type: {
              minFontSize: 16,
              maxFontSize: 22,
            },
          },
        })
      ).not.toThrow()
    })

    it('should produce consistent token output', () => {
      const tokens1 = generateSpacingTokens()
      const tokens2 = generateSpacingTokens()

      expect(JSON.stringify(tokens1)).toBe(JSON.stringify(tokens2))
    })

    it('should produce consistent type scale output', () => {
      const scale1 = generateFontSizeTokens()
      const scale2 = generateFontSizeTokens()

      expect(JSON.stringify(scale1)).toBe(JSON.stringify(scale2))
    })
  })
})

import { describe, it, expect } from 'vitest'
import { preset, createColorsPreset } from '../preset'
import { definePreset } from '@pandacss/dev'
import * as tokens from '../tokens/index'
import * as semanticTokens from '../semantic-tokens/index'
import {
  createRadixColors,
  colorRamp,
  createRampensauTokens,
  defaultRadixConfig,
} from '../lib/colors/index'

describe('Integration tests', () => {
  describe('Preset integration', () => {
    it('should integrate all modules correctly', () => {
      expect(preset).toBeDefined()
      expect(preset.name).toBe('@slurpyb/preset-colors')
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

  describe('createColorsPreset integration', () => {
    it('should create a complete color system', () => {
      const colorsPreset = createColorsPreset({
        accentColor: { name: 'primary', light: '#3b82f6', dark: '#60a5fa' },
        grayColor: { name: 'neutral', light: '#6b7280', dark: '#9ca3af' },
        backgroundColor: { name: 'surface', light: '#fafafa', dark: '#0a0a0a' },
      })

      const colors = colorsPreset.theme?.extend?.tokens?.colors
      expect(colors).toHaveProperty('primary')
      expect(colors).toHaveProperty('gray')
      expect(colors).toHaveProperty('surface')
      expect(colors).toHaveProperty('black')
      expect(colors).toHaveProperty('white')
    })

    it('should include UI semantic tokens', () => {
      const colorsPreset = createColorsPreset()
      const semanticColors = colorsPreset.theme?.extend?.semanticTokens?.colors

      expect(semanticColors).toHaveProperty('bg')
      expect(semanticColors?.bg).toHaveProperty('canvas')
      expect(semanticColors?.bg).toHaveProperty('default')
      expect(semanticColors?.bg).toHaveProperty('subtle')
      expect(semanticColors?.bg).toHaveProperty('muted')

      expect(semanticColors).toHaveProperty('fg')
      expect(semanticColors?.fg).toHaveProperty('default')
      expect(semanticColors?.fg).toHaveProperty('muted')
      expect(semanticColors?.fg).toHaveProperty('subtle')

      expect(semanticColors).toHaveProperty('border')
      expect(semanticColors?.border).toHaveProperty('default')
      expect(semanticColors?.border).toHaveProperty('muted')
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
      expect(() => createColorsPreset()).not.toThrow()
    })

    it('should not throw with custom configuration', () => {
      expect(() =>
        createColorsPreset({
          accentColor: { name: 'brand', light: '#ff0000', dark: '#ff5555' },
        })
      ).not.toThrow()
    })

    it('should produce consistent output', () => {
      const preset1 = createColorsPreset()
      const preset2 = createColorsPreset()

      expect(JSON.stringify(preset1)).toBe(JSON.stringify(preset2))
    })
  })
})

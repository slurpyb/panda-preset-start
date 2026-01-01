import { describe, it, expect } from 'vitest'
import { preset, createColorsPreset } from '../preset'
import { definePreset } from '@pandacss/dev'
import type { Preset } from '@pandacss/types'

describe('preset', () => {
  describe('preset structure', () => {
    it('should be a valid Preset object', () => {
      expect(preset).toBeDefined()
      expect(preset).toHaveProperty('name')
      expect(preset).toHaveProperty('theme')
    })

    it('should have the correct preset name', () => {
      expect(preset.name).toBe('@slurpyb/preset-colors')
    })

    it('should have theme configuration', () => {
      expect(preset.theme).toBeDefined()
      expect(preset.theme).toHaveProperty('extend')
    })

    it('should have extend object in theme', () => {
      expect(preset.theme?.extend).toBeDefined()
      expect(typeof preset.theme?.extend).toBe('object')
    })
  })

  describe('theme.extend configuration', () => {
    it('should include tokens', () => {
      expect(preset.theme?.extend).toHaveProperty('tokens')
    })

    it('should include semanticTokens', () => {
      expect(preset.theme?.extend).toHaveProperty('semanticTokens')
    })

    it('should have globalCss property', () => {
      expect(preset).toHaveProperty('globalCss')
    })
  })

  describe('token structure', () => {
    it('should have tokens with proper structure', () => {
      const tokens = preset.theme?.extend?.tokens
      expect(tokens).toBeDefined()
      expect(typeof tokens).toBe('object')
    })

    it('should have semantic tokens with proper structure', () => {
      const semanticTokens = preset.theme?.extend?.semanticTokens
      expect(semanticTokens).toBeDefined()
      expect(typeof semanticTokens).toBe('object')
    })

    it('should have colors in tokens', () => {
      const tokens = preset.theme?.extend?.tokens
      expect(tokens).toHaveProperty('colors')
    })

    it('should have base color tokens', () => {
      const colors = preset.theme?.extend?.tokens?.colors
      expect(colors).toHaveProperty('black')
      expect(colors).toHaveProperty('white')
      expect(colors).toHaveProperty('transparent')
      expect(colors).toHaveProperty('current')
    })
  })

  describe('preset immutability', () => {
    it('should not mutate when destructured', () => {
      const originalName = preset.name
      const { name, theme, ...rest } = preset

      expect(preset.name).toBe(originalName)
      expect(name).toBe(originalName)
    })

    it('should create independent instances via definePreset', () => {
      const instance1 = definePreset({ ...preset })
      const instance2 = definePreset({ ...preset })

      expect(instance1).not.toBe(instance2)
      expect(instance1.name).toBe(instance2.name)
    })
  })

  describe('createColorsPreset', () => {
    it('should create a preset with default configuration', () => {
      const colorsPreset = createColorsPreset()

      expect(colorsPreset).toBeDefined()
      expect(colorsPreset).toHaveProperty('name')
      expect(colorsPreset.name).toBe('@slurpyb/preset-colors')
    })

    it('should create a preset with custom accent color', () => {
      const colorsPreset = createColorsPreset({
        accentColor: { name: 'brand', light: '#3b82f6', dark: '#60a5fa' },
      })

      expect(colorsPreset).toBeDefined()
      expect(colorsPreset.theme?.extend?.tokens?.colors).toHaveProperty('brand')
    })

    it('should create a preset with custom gray color', () => {
      const colorsPreset = createColorsPreset({
        grayColor: { name: 'neutral', light: '#6b7280', dark: '#9ca3af' },
      })

      expect(colorsPreset).toBeDefined()
      expect(colorsPreset.theme?.extend?.tokens?.colors).toHaveProperty('gray')
    })

    it('should create a preset with custom background color', () => {
      const colorsPreset = createColorsPreset({
        backgroundColor: { name: 'surface', light: '#fafafa', dark: '#0a0a0a' },
      })

      expect(colorsPreset).toBeDefined()
      expect(colorsPreset.theme?.extend?.tokens?.colors).toHaveProperty('surface')
    })

    it('should include semantic tokens with light/dark mode support', () => {
      const colorsPreset = createColorsPreset()
      const semanticColors = colorsPreset.theme?.extend?.semanticTokens?.colors

      expect(semanticColors).toBeDefined()
      expect(semanticColors).toHaveProperty('bg')
      expect(semanticColors).toHaveProperty('fg')
      expect(semanticColors).toHaveProperty('border')
    })

    it('should generate 12-step color scale for accent', () => {
      const colorsPreset = createColorsPreset({
        accentColor: { name: 'primary', light: '#6366f1', dark: '#818cf8' },
      })

      const primaryColors = colorsPreset.theme?.extend?.tokens?.colors?.primary as Record<string, unknown>
      expect(primaryColors).toBeDefined()
      expect(primaryColors).toHaveProperty('light')
      expect(primaryColors).toHaveProperty('dark')

      const lightScale = primaryColors.light as Record<string, unknown>
      expect(lightScale).toHaveProperty('1')
      expect(lightScale).toHaveProperty('12')
      expect(lightScale).toHaveProperty('a1')
      expect(lightScale).toHaveProperty('a12')
    })

    it('should generate semantic tokens for custom accent', () => {
      const colorsPreset = createColorsPreset({
        accentColor: { name: 'brand', light: '#3b82f6', dark: '#60a5fa' },
      })

      const semanticColors = colorsPreset.theme?.extend?.semanticTokens?.colors
      expect(semanticColors).toHaveProperty('brand')
    })
  })

  describe('integration scenarios', () => {
    it('should work with PandaCSS defineConfig', () => {
      const config = {
        presets: [preset],
        include: ['./src/**/*.{ts,tsx}'],
        outdir: 'styled-system',
      }

      expect(config.presets).toHaveLength(1)
      expect(config.presets[0].name).toBe('@slurpyb/preset-colors')
    })

    it('should work alongside other presets', () => {
      const customPreset = definePreset({
        name: 'custom',
        theme: {
          extend: {
            tokens: {
              colors: {
                custom: { value: '#ff0000' },
              },
            },
          },
        },
      })

      const config = {
        presets: [preset, customPreset],
        include: ['./src/**/*.{ts,tsx}'],
      }

      expect(config.presets).toHaveLength(2)
      expect(config.presets[0].name).toBe('@slurpyb/preset-colors')
      expect(config.presets[1].name).toBe('custom')
    })

    it('should work with createColorsPreset factory', () => {
      const myPreset = createColorsPreset({
        accentColor: { name: 'brand', light: '#6366f1', dark: '#818cf8' },
        grayColor: { name: 'slate', light: '#64748b', dark: '#94a3b8' },
        backgroundColor: { name: 'canvas', light: '#ffffff', dark: '#0a0a0a' },
      })

      const config = {
        presets: [myPreset],
        include: ['./src/**/*.{ts,tsx}'],
      }

      expect(config.presets[0].theme?.extend?.tokens?.colors).toHaveProperty('brand')
      expect(config.presets[0].theme?.extend?.tokens?.colors).toHaveProperty('gray')
      expect(config.presets[0].theme?.extend?.tokens?.colors).toHaveProperty('canvas')
    })
  })
})

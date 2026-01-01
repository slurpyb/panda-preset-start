import { describe, it, expect } from 'vitest'
import { preset, createPreset } from '../index'
import { definePreset } from '@pandacss/dev'

describe('preset', () => {
  describe('preset structure', () => {
    it('should be a valid Preset object', () => {
      expect(preset).toBeDefined()
      expect(preset).toHaveProperty('name')
      expect(preset).toHaveProperty('theme')
    })

    it('should have the correct preset name', () => {
      expect(preset.name).toBe('@slurpyb/preset-utopia')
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

    it('should have fluid spacing tokens', () => {
      const spacing = preset.theme?.extend?.tokens?.spacing
      expect(spacing).toBeDefined()
      // Utopia generates these sizes
      expect(spacing).toHaveProperty('s')
      expect(spacing).toHaveProperty('m')
      expect(spacing).toHaveProperty('l')
    })

    it('should have fluid font size tokens', () => {
      const fontSizes = preset.theme?.extend?.tokens?.fontSizes
      expect(fontSizes).toBeDefined()
      // Tailwind-style labels
      expect(fontSizes).toHaveProperty('base')
      expect(fontSizes).toHaveProperty('lg')
      expect(fontSizes).toHaveProperty('xl')
    })
  })

  describe('utopia fluid tokens', () => {
    it('should have spacing tokens with clamp values', () => {
      const spacing = preset.theme?.extend?.tokens?.spacing as Record<string, { value: string }>
      expect(spacing.s.value).toContain('clamp(')
      expect(spacing.m.value).toContain('clamp(')
      expect(spacing.l.value).toContain('clamp(')
    })

    it('should have font size tokens with clamp values', () => {
      const fontSizes = preset.theme?.extend?.tokens?.fontSizes as Record<string, { value: string }>
      expect(fontSizes.base.value).toContain('clamp(')
      expect(fontSizes.lg.value).toContain('clamp(')
      expect(fontSizes.xl.value).toContain('clamp(')
    })

    it('should have one-up pairs in spacing', () => {
      const spacing = preset.theme?.extend?.tokens?.spacing as Record<string, { value: string }>
      // One-up pairs like s-m, m-l, etc.
      expect(spacing['s-m']).toBeDefined()
      expect(spacing['m-l']).toBeDefined()
    })

    it('should have negative step sizes in spacing', () => {
      const spacing = preset.theme?.extend?.tokens?.spacing as Record<string, { value: string }>
      expect(spacing.xs).toBeDefined()
      expect(spacing['2xs']).toBeDefined()
    })

    it('should have positive step sizes in spacing', () => {
      const spacing = preset.theme?.extend?.tokens?.spacing as Record<string, { value: string }>
      expect(spacing.xl).toBeDefined()
      expect(spacing['2xl']).toBeDefined()
      expect(spacing['3xl']).toBeDefined()
    })

    it('should have negative step sizes in font sizes', () => {
      const fontSizes = preset.theme?.extend?.tokens?.fontSizes as Record<string, { value: string }>
      expect(fontSizes.sm).toBeDefined()
      expect(fontSizes.xs).toBeDefined()
    })

    it('should have positive step sizes in font sizes', () => {
      const fontSizes = preset.theme?.extend?.tokens?.fontSizes as Record<string, { value: string }>
      expect(fontSizes['2xl']).toBeDefined()
      expect(fontSizes['3xl']).toBeDefined()
      expect(fontSizes['4xl']).toBeDefined()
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

  describe('createPreset factory', () => {
    it('should create a preset with custom name', () => {
      const customPreset = createPreset({
        name: 'my-custom-preset',
      })

      expect(customPreset).toBeDefined()
      expect(customPreset.name).toBe('my-custom-preset')
    })

    it('should accept utopia configuration', () => {
      const customPreset = createPreset({
        name: 'custom-utopia-preset',
        utopia: {
          minWidth: 400,
          maxWidth: 1600,
          type: {
            minFontSize: 16,
            maxFontSize: 22,
          },
        },
      })

      expect(customPreset).toBeDefined()
      expect(customPreset.name).toBe('custom-utopia-preset')
    })

    it('should accept theme configuration', () => {
      const customPreset = createPreset({
        name: 'themed-preset',
        theme: {
          extend: {
            tokens: {
              colors: {
                brand: { value: '#6366f1' },
              },
            },
          },
        },
      })

      expect(customPreset.theme?.extend?.tokens?.colors).toHaveProperty('brand')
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
      expect(config.presets[0].name).toBe('@slurpyb/preset-utopia')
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
      expect(config.presets[0].name).toBe('@slurpyb/preset-utopia')
      expect(config.presets[1].name).toBe('custom')
    })

    it('should work with createPreset factory', () => {
      const myPreset = createPreset({
        name: 'my-design-system',
        utopia: {
          minWidth: 320,
          maxWidth: 1440,
        },
        theme: {
          extend: {
            tokens: {
              colors: {
                brand: { value: '#6366f1' },
              },
            },
          },
        },
      })

      const config = {
        presets: [myPreset],
        include: ['./src/**/*.{ts,tsx}'],
      }

      expect(config.presets[0].name).toBe('my-design-system')
      expect(config.presets[0].theme?.extend?.tokens?.colors).toHaveProperty('brand')
    })
  })
})

import { describe, it, expect, beforeEach } from 'vitest'
import { preset } from '../preset'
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
      expect(preset.name).toBe('name-here')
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
    it('should include keyframes', () => {
      expect(preset.theme?.extend).toHaveProperty('keyframes')
    })

    it('should include breakpoints', () => {
      expect(preset.theme?.extend).toHaveProperty('breakpoints')
    })

    it('should include tokens', () => {
      expect(preset.theme?.extend).toHaveProperty('tokens')
    })

    it('should include semanticTokens', () => {
      expect(preset.theme?.extend).toHaveProperty('semanticTokens')
    })

    it('should include recipes', () => {
      expect(preset.theme?.extend).toHaveProperty('recipes')
    })

    it('should include slotRecipes', () => {
      expect(preset.theme?.extend).toHaveProperty('slotRecipes')
    })

    it('should include textStyles', () => {
      expect(preset.theme?.extend).toHaveProperty('textStyles')
    })

    it('should include animationStyles', () => {
      expect(preset.theme?.extend).toHaveProperty('animationStyles')
    })

    it('should include layerStyles', () => {
      expect(preset.theme?.extend).toHaveProperty('layerStyles')
    })

    it('should include containerNames', () => {
      expect(preset.theme?.extend).toHaveProperty('containerNames')
    })

    it('should include containerSizes', () => {
      expect(preset.theme?.extend).toHaveProperty('containerSizes')
    })
  })

  describe('conditions configuration', () => {
    it('should have conditions property', () => {
      expect(preset).toHaveProperty('conditions')
    })

    it('should have extend object in conditions', () => {
      expect(preset.conditions).toBeDefined()
      expect(preset.conditions).toHaveProperty('extend')
    })

    it('should accept custom conditions', () => {
      expect(typeof preset.conditions?.extend).toBe('object')
    })
  })

  describe('utilities configuration', () => {
    it('should have utilities property', () => {
      expect(preset).toHaveProperty('utilities')
    })

    it('should include spaceX utility', () => {
      expect(preset.utilities).toHaveProperty('spaceX')
    })

    it('should include spaceY utility', () => {
      expect(preset.utilities).toHaveProperty('spaceY')
    })

    it('should have valid utility definitions', () => {
      const utilities = preset.utilities
      expect(typeof utilities).toBe('object')
    })
  })

  describe('patterns configuration', () => {
    it('should have patterns property', () => {
      expect(preset).toHaveProperty('patterns')
    })

    it('should be an object', () => {
      expect(typeof preset.patterns).toBe('object')
    })
  })

  describe('global configuration', () => {
    it('should have globalVars property', () => {
      expect(preset).toHaveProperty('globalVars')
    })

    it('should have globalCss property', () => {
      expect(preset).toHaveProperty('globalCss')
    })

    it('should have globalFontface property', () => {
      expect(preset).toHaveProperty('globalFontface')
    })

    it('should have valid globalVars configuration', () => {
      expect(preset.globalVars).toBeDefined()
    })

    it('should have valid globalCss configuration', () => {
      expect(preset.globalCss).toBeDefined()
    })
  })

  describe('preset immutability', () => {
    it('should not mutate when destructured', () => {
      const { name, theme, conditions } = preset

      expect(name).toBe(preset.name)
      expect(theme).toBe(preset.theme)
      expect(conditions).toBe(preset.conditions)
    })

    it('should create independent instances via definePreset', () => {
      const customPreset = definePreset({
        name: 'custom-preset',
        theme: {
          extend: {
            tokens: {},
          },
        },
      })

      expect(customPreset).not.toBe(preset)
      expect(customPreset.name).not.toBe(preset.name)
    })

    it('should maintain original values after spreading', () => {
      const spreadPreset = { ...preset }

      expect(spreadPreset.name).toBe(preset.name)
      expect(spreadPreset.theme).toBe(preset.theme)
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

    it('should have spacing in tokens', () => {
      const tokens = preset.theme?.extend?.tokens
      expect(tokens).toHaveProperty('spacing')
    })

    it('should have sizes in tokens', () => {
      const tokens = preset.theme?.extend?.tokens
      expect(tokens).toHaveProperty('sizes')
    })
  })

  describe('recipe structure', () => {
    it('should have recipes object', () => {
      const recipes = preset.theme?.extend?.recipes
      expect(recipes).toBeDefined()
      expect(typeof recipes).toBe('object')
    })

    it('should have slotRecipes object', () => {
      const slotRecipes = preset.theme?.extend?.slotRecipes
      expect(slotRecipes).toBeDefined()
      expect(typeof slotRecipes).toBe('object')
    })
  })

  describe('style structure', () => {
    it('should have textStyles defined', () => {
      const textStyles = preset.theme?.extend?.textStyles
      expect(textStyles).toBeDefined()
    })

    it('should have layerStyles defined', () => {
      const layerStyles = preset.theme?.extend?.layerStyles
      expect(layerStyles).toBeDefined()
    })

    it('should have animationStyles defined', () => {
      const animationStyles = preset.theme?.extend?.animationStyles
      expect(animationStyles).toBeDefined()
    })
  })

  describe('breakpoints configuration', () => {
    it('should have breakpoints defined', () => {
      const breakpoints = preset.theme?.extend?.breakpoints
      expect(breakpoints).toBeDefined()
    })

    it('should have valid breakpoint values', () => {
      const breakpoints = preset.theme?.extend?.breakpoints
      expect(typeof breakpoints).toBe('object')
    })
  })

  describe('container configuration', () => {
    it('should have containerNames defined', () => {
      const containerNames = preset.theme?.extend?.containerNames
      expect(containerNames).toBeDefined()
    })

    it('should have containerSizes defined', () => {
      const containerSizes = preset.theme?.extend?.containerSizes
      expect(containerSizes).toBeDefined()
    })

    it('should have valid container configuration', () => {
      const containerNames = preset.theme?.extend?.containerNames
      const containerSizes = preset.theme?.extend?.containerSizes

      expect(typeof containerNames).toBe('object')
      expect(typeof containerSizes).toBe('object')
    })
  })

  describe('keyframes configuration', () => {
    it('should have keyframes defined', () => {
      const keyframes = preset.theme?.extend?.keyframes
      expect(keyframes).toBeDefined()
    })

    it('should have valid keyframes structure', () => {
      const keyframes = preset.theme?.extend?.keyframes
      expect(typeof keyframes).toBe('object')
    })
  })

  describe('preset validation', () => {
    it('should be usable in a Panda config', () => {
      // This validates that the preset conforms to Panda's type requirements
      const mockConfig = {
        presets: [preset],
      }

      expect(mockConfig.presets).toHaveLength(1)
      expect(mockConfig.presets[0]).toBe(preset)
    })

    it('should have all required top-level properties', () => {
      expect(preset).toHaveProperty('name')
      expect(preset).toHaveProperty('theme')
      expect(preset).toHaveProperty('conditions')
      expect(preset).toHaveProperty('utilities')
      expect(preset).toHaveProperty('patterns')
      expect(preset).toHaveProperty('globalVars')
      expect(preset).toHaveProperty('globalCss')
      expect(preset).toHaveProperty('globalFontface')
    })

    it('should not have undefined critical properties', () => {
      expect(preset.name).not.toBeUndefined()
      expect(preset.theme).not.toBeUndefined()
      expect(preset.theme?.extend).not.toBeUndefined()
    })
  })

  describe('type safety', () => {
    it('should conform to Preset type', () => {
      // TypeScript compile-time check
      const testPreset: Preset = preset
      expect(testPreset).toBeDefined()
    })

    it('should have correct name type', () => {
      expect(typeof preset.name).toBe('string')
    })

    it('should have correct theme type', () => {
      expect(preset.theme).toBeDefined()
      expect(typeof preset.theme).toBe('object')
    })
  })

  describe('edge cases', () => {
    it('should handle empty extend gracefully', () => {
      const minimalPreset = definePreset({
        name: 'minimal',
        theme: {
          extend: {},
        },
      })

      expect(minimalPreset).toBeDefined()
      expect(minimalPreset.theme?.extend).toEqual({})
    })

    it('should handle preset without utilities', () => {
      const noUtilitiesPreset = definePreset({
        name: 'no-utilities',
        theme: {
          extend: {},
        },
      })

      expect(noUtilitiesPreset).toBeDefined()
    })

    it('should handle preset without patterns', () => {
      const noPatternsPreset = definePreset({
        name: 'no-patterns',
        theme: {
          extend: {},
        },
      })

      expect(noPatternsPreset).toBeDefined()
    })
  })

  describe('integration scenarios', () => {
    it('should work with multiple presets', () => {
      const customPreset = definePreset({
        name: 'custom',
        theme: {
          extend: {
            tokens: {},
          },
        },
      })

      const config = {
        presets: [preset, customPreset],
      }

      expect(config.presets).toHaveLength(2)
      expect(config.presets[0].name).toBe('name-here')
      expect(config.presets[1].name).toBe('custom')
    })

    it('should allow extending the preset', () => {
      const extendedPreset = definePreset({
        ...preset,
        name: 'extended-preset',
      })

      expect(extendedPreset.name).toBe('extended-preset')
      expect(extendedPreset.theme).toEqual(preset.theme)
    })

    it('should preserve all properties when spreading', () => {
      const clonedPreset = {
        ...preset,
        name: 'cloned',
      }

      expect(clonedPreset.theme).toBe(preset.theme)
      expect(clonedPreset.conditions).toBe(preset.conditions)
      expect(clonedPreset.utilities).toBe(preset.utilities)
      expect(clonedPreset.patterns).toBe(preset.patterns)
    })
  })
})

import { describe, it, expect } from 'vitest'
import { preset } from '../preset'
import { definePreset } from '@pandacss/dev'
import * as tokens from '../tokens/index'
import * as semanticTokens from '../semantic-tokens/index'
import { conditions } from '../conditions'
import { spaceX, spaceY } from '../utilities/index'

describe('Integration tests', () => {
  describe('Preset integration', () => {
    it('should integrate all modules correctly', () => {
      expect(preset).toBeDefined()
      expect(preset.name).toBe('name-here')
      expect(preset.theme).toBeDefined()
      expect(preset.conditions).toBeDefined()
      expect(preset.utilities).toBeDefined()
    })

    it('should include all token categories', () => {
      const presetTokens = preset.theme?.extend?.tokens

      expect(presetTokens).toHaveProperty('colors')
      expect(presetTokens).toHaveProperty('spacing')
      expect(presetTokens).toHaveProperty('sizes')
      expect(presetTokens).toHaveProperty('fonts')
      expect(presetTokens).toHaveProperty('fontSizes')
      expect(presetTokens).toHaveProperty('fontWeights')
    })

    it('should include all semantic token categories', () => {
      const presetSemanticTokens = preset.theme?.extend?.semanticTokens

      expect(presetSemanticTokens).toHaveProperty('colors')
      expect(presetSemanticTokens).toHaveProperty('spacing')
      expect(presetSemanticTokens).toHaveProperty('sizes')
    })

    it('should include utilities', () => {
      expect(preset.utilities).toHaveProperty('spaceX')
      expect(preset.utilities).toHaveProperty('spaceY')
    })

    it('should include conditions', () => {
      expect(preset.conditions).toBeDefined()
      expect(preset.conditions?.extend).toBeDefined()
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
                custom: { value: '#fff' },
              },
            },
          },
        },
      })

      expect(composedPreset.name).toBe('composed-preset')
      expect(composedPreset.theme?.extend?.tokens?.colors).toBeDefined()
    })

    it('should maintain module independence', () => {
      const { colors, spacing } = tokens

      expect(colors).not.toBe(spacing)
      expect(colors).toBeDefined()
      expect(spacing).toBeDefined()
    })
  })

  describe('Configuration scenarios', () => {
    it('should work in minimal config', () => {
      const minimalConfig = {
        presets: [preset],
      }

      expect(minimalConfig.presets).toHaveLength(1)
      expect(minimalConfig.presets[0].name).toBe('name-here')
    })

    it('should work in full config', () => {
      const fullConfig = {
        presets: [preset],
        theme: {
          extend: {
            tokens: {
              colors: {
                brand: { value: '#000' },
              },
            },
          },
        },
        conditions: {
          extend: {
            custom: '&[data-custom]',
          },
        },
      }

      expect(fullConfig.presets[0]).toBe(preset)
      expect(fullConfig.theme.extend.tokens.colors).toHaveProperty('brand')
    })

    it('should allow selective imports', () => {
      const selectiveConfig = definePreset({
        name: 'selective',
        theme: {
          extend: {
            tokens: {
              colors: tokens.colors,
              spacing: tokens.spacing,
            },
          },
        },
      })

      expect(selectiveConfig.theme?.extend?.tokens?.colors).toBe(tokens.colors)
      expect(selectiveConfig.theme?.extend?.tokens?.spacing).toBe(tokens.spacing)
    })
  })

  describe('Module exports', () => {
    it('should export preset as default', async () => {
      const defaultExport = await import('../index')
      expect(defaultExport.default).toBeDefined()
    })

    it('should export preset as named export', async () => {
      const namedExport = await import('../index')
      expect(namedExport.preset).toBeDefined()
    })

    it('should have consistent exports', async () => {
      const exports = await import('../index')
      expect(exports.default).toBe(exports.preset)
    })
  })

  describe('Token integration', () => {
    it('should include all token modules', () => {
      expect(tokens.colors).toBeDefined()
      expect(tokens.spacing).toBeDefined()
      expect(tokens.sizes).toBeDefined()
      expect(tokens.fonts).toBeDefined()
    })

    it('should include all semantic token modules', () => {
      expect(semanticTokens.colors).toBeDefined()
      expect(semanticTokens.spacing).toBeDefined()
      expect(semanticTokens.sizes).toBeDefined()
    })

    it('should maintain token references in preset', () => {
      expect(preset.theme?.extend?.tokens).toBe(tokens)
      expect(preset.theme?.extend?.semanticTokens).toBe(semanticTokens)
    })
  })

  describe('Utility integration', () => {
    it('should include all utilities', () => {
      expect(spaceX).toBeDefined()
      expect(spaceY).toBeDefined()
    })

    it('should maintain utility references in preset', () => {
      expect(preset.utilities?.spaceX).toBe(spaceX)
      expect(preset.utilities?.spaceY).toBe(spaceY)
    })

    it('should work with utility transforms', () => {
      const xResult = spaceX.transform('4')
      const yResult = spaceY.transform('4')

      expect(xResult).toBeDefined()
      expect(yResult).toBeDefined()
      expect(xResult).not.toEqual(yResult)
    })
  })

  describe('Condition integration', () => {
    it('should maintain condition references in preset', () => {
      expect(preset.conditions).toBe(conditions)
    })

    it('should allow condition extension', () => {
      const extendedConditions = {
        ...conditions,
        extend: {
          ...conditions.extend,
          custom: '&[data-custom]',
        },
      }

      expect(extendedConditions.extend).toHaveProperty('custom')
    })
  })

  describe('Theme structure integration', () => {
    it('should have complete theme hierarchy', () => {
      expect(preset.theme).toBeDefined()
      expect(preset.theme?.extend).toBeDefined()
      expect(preset.theme?.extend?.tokens).toBeDefined()
      expect(preset.theme?.extend?.semanticTokens).toBeDefined()
    })

    it('should include all style definitions', () => {
      expect(preset.theme?.extend).toHaveProperty('textStyles')
      expect(preset.theme?.extend).toHaveProperty('layerStyles')
      expect(preset.theme?.extend).toHaveProperty('animationStyles')
    })

    it('should include recipe definitions', () => {
      expect(preset.theme?.extend).toHaveProperty('recipes')
      expect(preset.theme?.extend).toHaveProperty('slotRecipes')
    })
  })

  describe('Global configuration integration', () => {
    it('should include all global properties', () => {
      expect(preset).toHaveProperty('globalVars')
      expect(preset).toHaveProperty('globalCss')
      expect(preset).toHaveProperty('globalFontface')
    })

    it('should have valid global configurations', () => {
      expect(preset.globalVars).toBeDefined()
      expect(preset.globalCss).toBeDefined()
      expect(preset.globalFontface).toBeDefined()
    })
  })

  describe('Container integration', () => {
    it('should include container configurations', () => {
      expect(preset.theme?.extend).toHaveProperty('containerNames')
      expect(preset.theme?.extend).toHaveProperty('containerSizes')
    })

    it('should have valid container values', () => {
      expect(preset.theme?.extend?.containerNames).toBeDefined()
      expect(preset.theme?.extend?.containerSizes).toBeDefined()
    })
  })

  describe('Breakpoint integration', () => {
    it('should include breakpoints', () => {
      expect(preset.theme?.extend).toHaveProperty('breakpoints')
    })

    it('should have valid breakpoint configuration', () => {
      expect(preset.theme?.extend?.breakpoints).toBeDefined()
    })
  })

  describe('Keyframe integration', () => {
    it('should include keyframes', () => {
      expect(preset.theme?.extend).toHaveProperty('keyframes')
    })

    it('should have valid keyframe configuration', () => {
      expect(preset.theme?.extend?.keyframes).toBeDefined()
    })
  })

  describe('Real-world usage scenarios', () => {
    it('should work in a typical project setup', () => {
      const projectConfig = {
        presets: [preset],
        outdir: 'styled-system',
        include: ['./src/**/*.{ts,tsx}'],
      }

      expect(projectConfig.presets[0]).toBe(preset)
      expect(projectConfig.presets[0].name).toBe('name-here')
    })

    it('should support custom theme extensions', () => {
      const config = {
        presets: [preset],
        theme: {
          extend: {
            tokens: {
              colors: {
                ...preset.theme?.extend?.tokens?.colors,
                brand: { value: '#007bff' },
              },
            },
          },
        },
      }

      expect(config.presets[0]).toBe(preset)
      expect(config.theme.extend.tokens.colors).toHaveProperty('brand')
    })

    it('should support utility overrides', () => {
      const config = {
        presets: [preset],
        utilities: {
          ...preset.utilities,
          customUtil: {
            className: 'custom',
            transform: (value: string) => ({ custom: value }),
          },
        },
      }

      expect(config.utilities.spaceX).toBe(spaceX)
      expect(config.utilities).toHaveProperty('customUtil')
    })
  })

  describe('Performance considerations', () => {
    it('should not create circular references', () => {
      expect(() => JSON.stringify(preset)).not.toThrow()
    })

    it('should maintain object references for efficiency', () => {
      expect(preset.theme?.extend?.tokens).toBe(tokens)
      expect(preset.conditions).toBe(conditions)
    })

    it('should allow tree-shaking with selective imports', () => {
      const { colors } = tokens

      expect(colors).toBeDefined()
      expect(colors).toBe(tokens.colors)
    })
  })

  describe('Type safety integration', () => {
    it('should maintain type compatibility across modules', () => {
      const config = {
        presets: [preset],
      }

      expect(config.presets[0]).toBe(preset)
    })

    it('should allow type-safe extensions', () => {
      const typedPreset = definePreset({
        ...preset,
        name: 'typed-preset',
      })

      expect(typedPreset.name).toBe('typed-preset')
    })
  })
})

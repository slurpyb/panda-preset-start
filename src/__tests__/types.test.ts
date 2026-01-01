import { describe, it, expectTypeOf } from 'vitest'
import { preset } from '../preset'
import { definePreset } from '@pandacss/dev'
import type { Preset, ExtendableConditions } from '@pandacss/types'

describe('Type-level tests', () => {
  describe('Preset type', () => {
    it('should conform to Preset type', () => {
      expectTypeOf(preset).toMatchTypeOf<Preset>()
    })

    it('should have name property of string type', () => {
      expectTypeOf(preset.name).toBeString()
    })

    it('should have theme property', () => {
      expectTypeOf(preset.theme).not.toBeNever()
      expectTypeOf(preset.theme).toBeObject()
    })

    it('should have optional conditions property', () => {
      expectTypeOf(preset.conditions).toMatchTypeOf<ExtendableConditions | undefined>()
    })

    it('should have optional utilities property', () => {
      expectTypeOf(preset.utilities).not.toBeNever()
    })

    it('should have optional patterns property', () => {
      expectTypeOf(preset.patterns).not.toBeNever()
    })
  })

  describe('definePreset function', () => {
    it('should return Preset type', () => {
      const customPreset = definePreset({
        name: 'test-preset',
      })

      expectTypeOf(customPreset).toMatchTypeOf<Preset>()
    })

    it('should accept minimal configuration', () => {
      const minimalPreset = definePreset({
        name: 'minimal',
      })

      expectTypeOf(minimalPreset).toMatchTypeOf<Preset>()
      expectTypeOf(minimalPreset.name).toBeString()
    })

    it('should accept full configuration', () => {
      const fullPreset = definePreset({
        name: 'full',
        theme: {
          extend: {
            tokens: {},
            semanticTokens: {},
            recipes: {},
          },
        },
        conditions: {
          extend: {},
        },
        utilities: {},
        patterns: {},
      })

      expectTypeOf(fullPreset).toMatchTypeOf<Preset>()
    })

    it('should infer correct parameter types', () => {
      expectTypeOf(definePreset).parameter(0).toMatchTypeOf<Preset>()
    })
  })

  describe('Theme configuration types', () => {
    it('should have extend object in theme', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend).toBeObject()
      }
    })

    it('should have tokens in theme.extend', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.tokens).not.toBeNever()
      }
    })

    it('should have semanticTokens in theme.extend', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.semanticTokens).not.toBeNever()
      }
    })

    it('should have recipes in theme.extend', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.recipes).not.toBeNever()
      }
    })

    it('should have slotRecipes in theme.extend', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.slotRecipes).not.toBeNever()
      }
    })

    it('should have breakpoints in theme.extend', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.breakpoints).not.toBeNever()
      }
    })

    it('should have keyframes in theme.extend', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.keyframes).not.toBeNever()
      }
    })
  })

  describe('Token types', () => {
    it('should have colors token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.colors).not.toBeNever()
      }
    })

    it('should have spacing token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.spacing).not.toBeNever()
      }
    })

    it('should have sizes token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.sizes).not.toBeNever()
      }
    })

    it('should have fonts token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.fonts).not.toBeNever()
      }
    })

    it('should have fontSizes token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.fontSizes).not.toBeNever()
      }
    })

    it('should have fontWeights token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.fontWeights).not.toBeNever()
      }
    })

    it('should have lineHeights token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.lineHeights).not.toBeNever()
      }
    })

    it('should have letterSpacings token type', () => {
      if (preset.theme?.extend?.tokens) {
        expectTypeOf(preset.theme.extend.tokens.letterSpacings).not.toBeNever()
      }
    })
  })

  describe('Semantic token types', () => {
    it('should have colors semantic token type', () => {
      if (preset.theme?.extend?.semanticTokens) {
        expectTypeOf(preset.theme.extend.semanticTokens.colors).not.toBeNever()
      }
    })

    it('should have spacing semantic token type', () => {
      if (preset.theme?.extend?.semanticTokens) {
        expectTypeOf(preset.theme.extend.semanticTokens.spacing).not.toBeNever()
      }
    })

    it('should have sizes semantic token type', () => {
      if (preset.theme?.extend?.semanticTokens) {
        expectTypeOf(preset.theme.extend.semanticTokens.sizes).not.toBeNever()
      }
    })
  })

  describe('Conditions types', () => {
    it('should have extend object', () => {
      if (preset.conditions) {
        expectTypeOf(preset.conditions).toHaveProperty('extend')
      }
    })

    it('should match ExtendableConditions type', () => {
      if (preset.conditions) {
        expectTypeOf(preset.conditions).toMatchTypeOf<ExtendableConditions>()
      }
    })

    it('should allow string values in extend', () => {
      const customConditions: ExtendableConditions = {
        extend: {
          ltr: '[dir=ltr] &',
          rtl: '[dir=rtl] &',
        },
      }

      expectTypeOf(customConditions).toMatchTypeOf<ExtendableConditions>()
    })
  })

  describe('Utilities types', () => {
    it('should have spaceX utility', () => {
      if (preset.utilities) {
        expectTypeOf(preset.utilities).toHaveProperty('spaceX')
      }
    })

    it('should have spaceY utility', () => {
      if (preset.utilities) {
        expectTypeOf(preset.utilities).toHaveProperty('spaceY')
      }
    })

    it('should accept utility definitions', () => {
      if (preset.utilities) {
        expectTypeOf(preset.utilities).toBeObject()
      }
    })
  })

  describe('Patterns types', () => {
    it('should be an object type', () => {
      if (preset.patterns) {
        expectTypeOf(preset.patterns).toBeObject()
      }
    })

    it('should accept pattern definitions', () => {
      expectTypeOf(preset.patterns).not.toBeNever()
    })
  })

  describe('Global configuration types', () => {
    it('should have globalVars property', () => {
      expectTypeOf(preset.globalVars).not.toBeNever()
    })

    it('should have globalCss property', () => {
      expectTypeOf(preset.globalCss).not.toBeNever()
    })

    it('should have globalFontface property', () => {
      expectTypeOf(preset.globalFontface).not.toBeNever()
    })
  })

  describe('Style types', () => {
    it('should have textStyles property', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.textStyles).not.toBeNever()
      }
    })

    it('should have layerStyles property', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.layerStyles).not.toBeNever()
      }
    })

    it('should have animationStyles property', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.animationStyles).not.toBeNever()
      }
    })
  })

  describe('Container types', () => {
    it('should have containerNames property', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.containerNames).not.toBeNever()
      }
    })

    it('should have containerSizes property', () => {
      if (preset.theme?.extend) {
        expectTypeOf(preset.theme.extend.containerSizes).not.toBeNever()
      }
    })
  })

  describe('Type immutability', () => {
    it('should maintain types through spreading', () => {
      const spreadPreset = { ...preset }
      expectTypeOf(spreadPreset).toMatchTypeOf<Preset>()
    })

    it('should maintain types through destructuring', () => {
      const { name, theme } = preset
      expectTypeOf(name).toBeString()
      expectTypeOf(theme).not.toBeNever()
    })

    it('should allow partial overrides', () => {
      const customPreset: Preset = {
        ...preset,
        name: 'custom',
      }

      expectTypeOf(customPreset).toMatchTypeOf<Preset>()
      expectTypeOf(customPreset.name).toBeString()
    })
  })

  describe('Generic type compatibility', () => {
    it('should work in preset array', () => {
      const presets: Preset[] = [preset]
      expectTypeOf(presets).toMatchTypeOf<Preset[]>()
    })

    it('should work in config object', () => {
      const config = {
        presets: [preset],
      }

      expectTypeOf(config.presets).toMatchTypeOf<Preset[]>()
    })

    it('should maintain type through function return', () => {
      const getPreset = (): Preset => preset
      expectTypeOf(getPreset()).toMatchTypeOf<Preset>()
    })
  })

  describe('Optional property types', () => {
    it('should handle optional theme.extend', () => {
      const minimalPreset = definePreset({
        name: 'minimal',
      })

      expectTypeOf(minimalPreset.theme).not.toBeNever()
    })

    it('should handle optional conditions', () => {
      const noConditionsPreset = definePreset({
        name: 'no-conditions',
      })

      expectTypeOf(noConditionsPreset.conditions).toEqualTypeOf<ExtendableConditions | undefined>()
    })

    it('should handle optional utilities', () => {
      const noUtilitiesPreset = definePreset({
        name: 'no-utilities',
      })

      expectTypeOf(noUtilitiesPreset.utilities).not.toBeNever()
    })
  })

  describe('Nested type structures', () => {
    it('should have correct nested token types', () => {
      if (preset.theme?.extend?.tokens?.colors) {
        expectTypeOf(preset.theme.extend.tokens.colors).toBeObject()
      }
    })

    it('should have correct nested semantic token types', () => {
      if (preset.theme?.extend?.semanticTokens?.colors) {
        expectTypeOf(preset.theme.extend.semanticTokens.colors).toBeObject()
      }
    })

    it('should have correct nested recipe types', () => {
      if (preset.theme?.extend?.recipes) {
        expectTypeOf(preset.theme.extend.recipes).toBeObject()
      }
    })
  })

  describe('Type constraints', () => {
    it('should enforce name as string', () => {
      const testPreset = definePreset({
        name: 'test' as const,
      })

      expectTypeOf(testPreset.name).toBeString()
    })

    it('should allow any valid preset configuration', () => {
      const validPreset: Preset = {
        name: 'valid',
        theme: {
          extend: {
            tokens: {
              colors: {
                primary: { value: '#000' },
              },
            },
          },
        },
      }

      expectTypeOf(validPreset).toMatchTypeOf<Preset>()
    })
  })
})

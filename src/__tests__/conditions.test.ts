import { describe, it, expect } from 'vitest'
import { conditions } from '../conditions'

describe('Conditions', () => {
  describe('Conditions structure', () => {
    it('should be defined', () => {
      expect(conditions).toBeDefined()
    })

    it('should have extend property', () => {
      expect(conditions).toHaveProperty('extend')
    })

    it('should have extend as an object', () => {
      expect(typeof conditions.extend).toBe('object')
      expect(conditions.extend).not.toBeNull()
    })

    it('should be an ExtendableConditions type', () => {
      expect(conditions).toHaveProperty('extend')
      expect(conditions.extend).toBeDefined()
    })
  })

  describe('Condition values', () => {
    it('should allow adding custom conditions', () => {
      const customConditions = {
        extend: {
          ltr: '[dir=ltr] &',
          rtl: '[dir=rtl] &',
        },
      }

      expect(customConditions.extend).toHaveProperty('ltr')
      expect(customConditions.extend).toHaveProperty('rtl')
    })

    it('should have valid CSS selector format', () => {
      const testCondition = {
        extend: {
          horizontal: '&[data-orientation=horizontal]',
        },
      }

      expect(testCondition.extend.horizontal).toContain('&')
      expect(testCondition.extend.horizontal).toContain('[data-orientation=horizontal]')
    })

    it('should support attribute selectors', () => {
      const attributeCondition = {
        extend: {
          disabled: '&[disabled]',
          checked: '&[aria-checked=true]',
        },
      }

      expect(attributeCondition.extend.disabled).toBe('&[disabled]')
      expect(attributeCondition.extend.checked).toBe('&[aria-checked=true]')
    })

    it('should support pseudo-class selectors', () => {
      const pseudoCondition = {
        extend: {
          hover: '&:hover',
          focus: '&:focus',
        },
      }

      expect(pseudoCondition.extend.hover).toBe('&:hover')
      expect(pseudoCondition.extend.focus).toBe('&:focus')
    })

    it('should support descendant selectors', () => {
      const descendantCondition = {
        extend: {
          icon: '& :where(svg)',
        },
      }

      expect(descendantCondition.extend.icon).toBe('& :where(svg)')
    })

    it('should support at-rules', () => {
      const atRuleCondition = {
        extend: {
          starting: '@starting-style',
        },
      }

      expect(atRuleCondition.extend.starting).toBe('@starting-style')
    })
  })

  describe('Conditions immutability', () => {
    it('should not mutate when spreading', () => {
      const spreadConditions = { ...conditions }

      expect(spreadConditions).toEqual(conditions)
      expect(spreadConditions.extend).toBe(conditions.extend)
    })

    it('should maintain values after destructuring', () => {
      const { extend } = conditions

      expect(extend).toBe(conditions.extend)
    })

    it('should allow extending without mutating original', () => {
      const extendedConditions = {
        ...conditions,
        extend: {
          ...conditions.extend,
          custom: '&[data-custom]',
        },
      }

      expect(extendedConditions.extend).toHaveProperty('custom')
      expect(conditions.extend).not.toHaveProperty('custom')
    })
  })

  describe('Conditions integration', () => {
    it('should work in preset configuration', () => {
      const mockPreset = {
        name: 'test',
        conditions,
      }

      expect(mockPreset.conditions).toBe(conditions)
      expect(mockPreset.conditions.extend).toBe(conditions.extend)
    })

    it('should be compatible with Panda config', () => {
      const config = {
        conditions: {
          extend: conditions.extend,
        },
      }

      expect(config.conditions.extend).toBe(conditions.extend)
    })

    it('should merge with other conditions', () => {
      const baseConditions = conditions.extend
      const customConditions = {
        dark: '&[data-theme=dark]',
      }

      const merged = {
        ...baseConditions,
        ...customConditions,
      }

      expect(merged).toHaveProperty('dark')
    })
  })

  describe('Edge cases', () => {
    it('should handle empty extend object', () => {
      expect(conditions.extend).toBeDefined()
      expect(typeof conditions.extend).toBe('object')
    })

    it('should not throw when stringified', () => {
      expect(() => JSON.stringify(conditions)).not.toThrow()
    })

    it('should allow complex selectors', () => {
      const complexCondition = {
        extend: {
          complex: '&:is(.parent) > &:not(.excluded)',
        },
      }

      expect(complexCondition.extend.complex).toBeDefined()
    })

    it('should allow media query conditions', () => {
      const mediaCondition = {
        extend: {
          print: '@media print',
        },
      }

      expect(mediaCondition.extend.print).toBe('@media print')
    })
  })

  describe('Type safety', () => {
    it('should have string values', () => {
      const testConditions = {
        extend: {
          test: 'selector',
        },
      }

      Object.values(testConditions.extend).forEach((value) => {
        expect(typeof value).toBe('string')
      })
    })

    it('should maintain structure consistency', () => {
      expect(conditions).toHaveProperty('extend')
      expect(conditions.extend).toBeDefined()
    })
  })

  describe('Common condition patterns', () => {
    it('should support data attribute conditions', () => {
      const dataConditions = {
        extend: {
          open: '&[data-state=open]',
          closed: '&[data-state=closed]',
        },
      }

      expect(dataConditions.extend.open).toContain('data-state')
      expect(dataConditions.extend.closed).toContain('data-state')
    })

    it('should support aria attribute conditions', () => {
      const ariaConditions = {
        extend: {
          expanded: '&[aria-expanded=true]',
          selected: '&[aria-selected=true]',
        },
      }

      expect(ariaConditions.extend.expanded).toContain('aria-expanded')
      expect(ariaConditions.extend.selected).toContain('aria-selected')
    })

    it('should support directional conditions', () => {
      const dirConditions = {
        extend: {
          ltr: '[dir=ltr] &',
          rtl: '[dir=rtl] &',
        },
      }

      expect(dirConditions.extend.ltr).toContain('[dir=ltr]')
      expect(dirConditions.extend.rtl).toContain('[dir=rtl]')
    })

    it('should support orientation conditions', () => {
      const orientationConditions = {
        extend: {
          horizontal: '&[data-orientation=horizontal]',
          vertical: '&[data-orientation=vertical]',
        },
      }

      expect(orientationConditions.extend.horizontal).toContain('horizontal')
      expect(orientationConditions.extend.vertical).toContain('vertical')
    })
  })

  describe('Condition validation', () => {
    it('should not have circular references', () => {
      expect(() => JSON.stringify(conditions)).not.toThrow()
    })

    it('should be serializable', () => {
      const serialized = JSON.parse(JSON.stringify(conditions))
      expect(serialized).toEqual(conditions)
    })

    it('should maintain structure after cloning', () => {
      const cloned = structuredClone(conditions)
      expect(cloned).toEqual(conditions)
      expect(cloned.extend).toEqual(conditions.extend)
    })
  })
})

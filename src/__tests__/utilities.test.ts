import { describe, it, expect } from 'vitest'
import { spaceX, spaceY } from '../utilities/index'

describe('Utilities', () => {
  describe('spaceX utility', () => {
    it('should be defined', () => {
      expect(spaceX).toBeDefined()
    })

    it('should have className property', () => {
      expect(spaceX).toHaveProperty('className')
    })

    it('should have correct className value', () => {
      expect(spaceX.className).toBe('spaceX')
    })

    it('should have transform function', () => {
      expect(spaceX).toHaveProperty('transform')
      expect(typeof spaceX.transform).toBe('function')
    })

    it('should transform value to marginLeft', () => {
      const result = spaceX.transform('4')

      expect(result).toBeDefined()
      expect(result).toHaveProperty('& > * + *')
      expect(result['& > * + *']).toHaveProperty('marginLeft')
      expect(result['& > * + *'].marginLeft).toBe('4')
    })

    it('should handle different spacing values', () => {
      const testValues = ['2', '4', '8', '16']

      testValues.forEach((value) => {
        const result = spaceX.transform(value)
        expect(result['& > * + *'].marginLeft).toBe(value)
      })
    })

    it('should handle token values', () => {
      const result = spaceX.transform('spacing.4')
      expect(result['& > * + *'].marginLeft).toBe('spacing.4')
    })

    it('should handle custom CSS values', () => {
      const result = spaceX.transform('1rem')
      expect(result['& > * + *'].marginLeft).toBe('1rem')
    })
  })

  describe('spaceY utility', () => {
    it('should be defined', () => {
      expect(spaceY).toBeDefined()
    })

    it('should have className property', () => {
      expect(spaceY).toHaveProperty('className')
    })

    it('should have correct className value', () => {
      expect(spaceY.className).toBe('spaceY')
    })

    it('should have transform function', () => {
      expect(spaceY).toHaveProperty('transform')
      expect(typeof spaceY.transform).toBe('function')
    })

    it('should transform value to marginTop', () => {
      const result = spaceY.transform('4')

      expect(result).toBeDefined()
      expect(result).toHaveProperty('& > * + *')
      expect(result['& > * + *']).toHaveProperty('marginTop')
      expect(result['& > * + *'].marginTop).toBe('4')
    })

    it('should handle different spacing values', () => {
      const testValues = ['2', '4', '8', '16']

      testValues.forEach((value) => {
        const result = spaceY.transform(value)
        expect(result['& > * + *'].marginTop).toBe(value)
      })
    })

    it('should handle token values', () => {
      const result = spaceY.transform('spacing.4')
      expect(result['& > * + *'].marginTop).toBe('spacing.4')
    })

    it('should handle custom CSS values', () => {
      const result = spaceY.transform('1rem')
      expect(result['& > * + *'].marginTop).toBe('1rem')
    })
  })

  describe('Utility combinations', () => {
    it('should work independently', () => {
      const xResult = spaceX.transform('4')
      const yResult = spaceY.transform('8')

      expect(xResult['& > * + *'].marginLeft).toBe('4')
      expect(yResult['& > * + *'].marginTop).toBe('8')
      expect(xResult).not.toEqual(yResult)
    })

    it('should not interfere with each other', () => {
      const xResult1 = spaceX.transform('4')
      const yResult = spaceY.transform('8')
      const xResult2 = spaceX.transform('4')

      expect(xResult1).toEqual(xResult2)
      expect(xResult1).not.toEqual(yResult)
    })
  })

  describe('Edge cases', () => {
    it('should handle zero value', () => {
      const xResult = spaceX.transform('0')
      const yResult = spaceY.transform('0')

      expect(xResult['& > * + *'].marginLeft).toBe('0')
      expect(yResult['& > * + *'].marginTop).toBe('0')
    })

    it('should handle negative values', () => {
      const xResult = spaceX.transform('-4')
      const yResult = spaceY.transform('-4')

      expect(xResult['& > * + *'].marginLeft).toBe('-4')
      expect(yResult['& > * + *'].marginTop).toBe('-4')
    })

    it('should handle calc() values', () => {
      const calcValue = 'calc(1rem + 2px)'
      const xResult = spaceX.transform(calcValue)
      const yResult = spaceY.transform(calcValue)

      expect(xResult['& > * + *'].marginLeft).toBe(calcValue)
      expect(yResult['& > * + *'].marginTop).toBe(calcValue)
    })

    it('should handle CSS variables', () => {
      const varValue = 'var(--custom-spacing)'
      const xResult = spaceX.transform(varValue)
      const yResult = spaceY.transform(varValue)

      expect(xResult['& > * + *'].marginLeft).toBe(varValue)
      expect(yResult['& > * + *'].marginTop).toBe(varValue)
    })
  })

  describe('Structure validation', () => {
    it('should return correct selector structure for spaceX', () => {
      const result = spaceX.transform('4')
      const keys = Object.keys(result)

      expect(keys).toHaveLength(1)
      expect(keys[0]).toBe('& > * + *')
    })

    it('should return correct selector structure for spaceY', () => {
      const result = spaceY.transform('4')
      const keys = Object.keys(result)

      expect(keys).toHaveLength(1)
      expect(keys[0]).toBe('& > * + *')
    })

    it('should have only marginLeft in spaceX result', () => {
      const result = spaceX.transform('4')
      const properties = Object.keys(result['& > * + *'])

      expect(properties).toHaveLength(1)
      expect(properties[0]).toBe('marginLeft')
    })

    it('should have only marginTop in spaceY result', () => {
      const result = spaceY.transform('4')
      const properties = Object.keys(result['& > * + *'])

      expect(properties).toHaveLength(1)
      expect(properties[0]).toBe('marginTop')
    })
  })

  describe('Type consistency', () => {
    it('should always return object', () => {
      const values = ['0', '4', '1rem', 'var(--spacing)']

      values.forEach((value) => {
        const xResult = spaceX.transform(value)
        const yResult = spaceY.transform(value)

        expect(typeof xResult).toBe('object')
        expect(typeof yResult).toBe('object')
      })
    })

    it('should preserve value type', () => {
      const stringValue = '4'
      const xResult = spaceX.transform(stringValue)

      expect(typeof xResult['& > * + *'].marginLeft).toBe('string')
    })
  })

  describe('Utility metadata', () => {
    it('should have consistent structure', () => {
      expect(spaceX).toHaveProperty('className')
      expect(spaceX).toHaveProperty('transform')
      expect(spaceY).toHaveProperty('className')
      expect(spaceY).toHaveProperty('transform')
    })

    it('should have different classNames', () => {
      expect(spaceX.className).not.toBe(spaceY.className)
    })

    it('should have different transform functions', () => {
      expect(spaceX.transform).not.toBe(spaceY.transform)
    })
  })
})

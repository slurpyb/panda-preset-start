# Test Suite Documentation

This directory contains comprehensive tests for the PandaCSS preset boilerplate.

## Test Structure

### Test Files

- **preset.test.ts** - Tests for the main preset configuration
- **types.test.ts** - Type-level tests using expectTypeOf
- **utilities.test.ts** - Tests for custom utilities (spaceX, spaceY)
- **tokens.test.ts** - Tests for design tokens
- **conditions.test.ts** - Tests for custom conditions
- **integration.test.ts** - Integration tests across all modules

## Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run tests with coverage
pnpm test --coverage

# Run specific test file
pnpm test preset.test.ts

# Run tests with UI
pnpm test --ui
```

## Test Coverage Goals

- **Statements**: >80%
- **Branches**: >75%
- **Functions**: >80%
- **Lines**: >80%

## Test Categories

### 1. Unit Tests

Each module is tested independently:

- **Preset Structure**: Validates preset configuration
- **Token Structure**: Validates token definitions
- **Utility Behavior**: Tests utility transforms
- **Condition Definitions**: Tests custom conditions
- **Type Safety**: Validates TypeScript types

### 2. Integration Tests

Tests how modules work together:

- **Module Compatibility**: Cross-module integration
- **Configuration Scenarios**: Real-world usage patterns
- **Export Consistency**: Module export validation
- **Performance**: Circular reference checks

### 3. Type Tests

Type-level tests using Vitest's `expectTypeOf`:

- **Type Constraints**: Validates type definitions
- **Type Inference**: Tests type inference
- **Generic Compatibility**: Tests generic type usage

## Test Patterns

### Basic Test Structure

```typescript
import { describe, it, expect } from 'vitest'
import { preset } from '../preset'

describe('Feature', () => {
  it('should behave correctly', () => {
    expect(preset).toBeDefined()
  })
})
```

### Type Testing

```typescript
import { expectTypeOf } from 'vitest'
import { preset } from '../preset'

it('should have correct type', () => {
  expectTypeOf(preset.name).toBeString()
})
```

### Integration Testing

```typescript
it('should work with other modules', () => {
  const config = {
    presets: [preset],
  }

  expect(config.presets[0]).toBe(preset)
})
```

## Writing New Tests

### Guidelines

1. **Descriptive Names**: Use clear test descriptions
2. **Single Responsibility**: One assertion per test
3. **Arrange-Act-Assert**: Follow AAA pattern
4. **Edge Cases**: Test boundary conditions
5. **Type Safety**: Include type-level tests

### Example

```typescript
describe('New Feature', () => {
  describe('basic functionality', () => {
    it('should have expected property', () => {
      // Arrange
      const feature = createFeature()

      // Act
      const result = feature.process()

      // Assert
      expect(result).toBeDefined()
    })
  })

  describe('edge cases', () => {
    it('should handle empty input', () => {
      expect(() => process('')).not.toThrow()
    })
  })

  describe('type safety', () => {
    it('should have correct type', () => {
      expectTypeOf(feature).toMatchTypeOf<Feature>()
    })
  })
})
```

## Common Test Scenarios

### Testing Preset Configuration

```typescript
it('should have valid preset structure', () => {
  expect(preset).toHaveProperty('name')
  expect(preset).toHaveProperty('theme')
  expect(preset.theme?.extend).toBeDefined()
})
```

### Testing Utilities

```typescript
it('should transform values correctly', () => {
  const result = spaceX.transform('4')
  expect(result['& > * + *'].marginLeft).toBe('4')
})
```

### Testing Conditions

```typescript
it('should have valid selector format', () => {
  const condition = '&[data-state=open]'
  expect(condition).toContain('&')
  expect(condition).toContain('[data-state=open]')
})
```

### Testing Tokens

```typescript
it('should export token categories', () => {
  expect(tokens).toHaveProperty('colors')
  expect(tokens).toHaveProperty('spacing')
})
```

## Debugging Tests

### Run Single Test

```bash
pnpm test -t "should have correct preset name"
```

### Debug Mode

```bash
pnpm test --inspect-brk
```

### Verbose Output

```bash
pnpm test --reporter=verbose
```

## CI/CD Integration

Tests are run automatically on:

- Pull requests
- Commits to main branch
- Pre-commit hooks (if configured)

## Test Maintenance

### When to Update Tests

- Adding new features
- Modifying existing functionality
- Fixing bugs
- Refactoring code

### Test Checklist

- [ ] Tests are descriptive
- [ ] Edge cases are covered
- [ ] Type tests are included
- [ ] Integration tests pass
- [ ] Coverage meets threshold
- [ ] No console warnings/errors

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [PandaCSS Documentation](https://panda-css.com/)

## Contributing

When adding new tests:

1. Follow existing patterns
2. Maintain test organization
3. Update this README if needed
4. Ensure all tests pass
5. Check coverage reports

## Test Metrics

Current test suite includes:

- **150+ test cases**
- **6 test files**
- **Comprehensive coverage** of all modules
- **Type-level validation**
- **Integration scenarios**

## Support

For questions or issues with tests:

1. Check test output for details
2. Review this documentation
3. Check Vitest documentation
4. Open an issue if needed

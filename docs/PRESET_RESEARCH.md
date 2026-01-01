# PandaCSS Preset Research Findings

## Executive Summary

This document provides comprehensive research on PandaCSS preset patterns based on the official documentation. A preset is a reusable configuration object that can be shared across projects to provide consistent theming, utilities, patterns, and styles.

---

## 1. Preset Interface & Structure

### 1.1 Defining a Preset

Presets are created using the `definePreset` function from `@pandacss/dev`:

```typescript
import { definePreset } from "@pandacss/dev";

export default definePreset({
  name: "my-preset", // REQUIRED: Every preset must have a unique name
  theme: { /* ... */ },
  conditions: { /* ... */ },
  utilities: { /* ... */ },
  patterns: { /* ... */ },
  globalCss: { /* ... */ },
  globalFontface: { /* ... */ },
  staticCss: { /* ... */ }
});
```

### 1.2 Available Preset Configuration Keys

According to the documentation, a preset can include the following top-level properties:

1. **`name`** (REQUIRED) - Unique identifier for the preset
2. **`theme`** - Token definitions, semantic tokens, recipes, and styles
3. **`conditions`** - Custom conditional styles (like `_hover`, `_dark`, etc.)
4. **`utilities`** - Custom CSS utility properties
5. **`patterns`** - Layout primitives and pattern abstractions
6. **`globalCss`** - Global CSS styles and CSS variables
7. **`globalFontface`** - Global font-face declarations
8. **`staticCss`** - Static CSS generation configuration

### 1.3 Difference: defineConfig vs definePreset

**Key distinction:**
- `defineConfig` - Used in app configuration, shows ALL config keys available
- `definePreset` - Used for reusable presets, shows ONLY keys that will be merged into an app's config

---

## 2. Theme Configuration

The `theme` object is the core of a preset and contains all design tokens and styling abstractions.

### 2.1 Theme Structure

```typescript
theme: {
  extend: {
    // OR omit 'extend' to completely override
    tokens: { /* ... */ },
    semanticTokens: { /* ... */ },
    breakpoints: { /* ... */ },
    keyframes: { /* ... */ },
    textStyles: { /* ... */ },
    layerStyles: { /* ... */ },
    animationStyles: { /* ... */ },
    recipes: { /* ... */ },
    slotRecipes: { /* ... */ },
    containerNames: [ /* ... */ ],
    containerSizes: { /* ... */ },
    colorPalette: { /* ... */ }
  }
}
```

### 2.2 Tokens (Raw Design Tokens)

Tokens are the foundational design values. Common token categories:

#### 2.2.1 Colors
```typescript
tokens: {
  colors: {
    rose: {
      50: { value: "#fff1f2" },
      100: { value: "#ffe4e6" },
      // ... up to 900
      800: { value: "#9f2233" },
    },
    brand: {
      value: "#EA8433",
      description: "Primary brand color" // Optional
    }
  }
}
```

**Best Practice:** Use numeric ranges from `50` to `900` for color scales.

#### 2.2.2 Spacing
```typescript
tokens: {
  spacing: {
    gutter: { value: "32px" },
    0: { value: "0" },
    1: { value: "0.25rem" },
    // ... standard spacing scale
  }
}
```

#### 2.2.3 Sizing
```typescript
tokens: {
  sizes: {
    icon: { value: "24px" },
    xs: { value: "20rem" },
    // ... inherits from spacing tokens
  }
}
```

#### 2.2.4 Fonts
```typescript
tokens: {
  fonts: {
    body: { value: "system-ui, sans-serif" },
    heading: { value: "Georgia, serif" },
    mono: { value: "Menlo, monospace" },
    marketing: { value: "Inter Variable" }
  }
}
```

#### 2.2.5 Font Sizes
```typescript
tokens: {
  fontSizes: {
    xs: { value: "0.75rem" },
    sm: { value: "0.875rem" },
    big: { value: "80px" }
  }
}
```

#### 2.2.6 Border Radius (Radii)
```typescript
tokens: {
  radii: {
    none: { value: "0" },
    sm: { value: "0.125rem" },
    md: { value: "0.375rem" },
    lg: { value: "0.5rem" },
    full: { value: "9999px" }
  }
}
```

#### 2.2.7 Shadows
```typescript
tokens: {
  shadows: {
    xs: { value: "0 1px 2px 0 rgb(0 0 0 / 0.05)" },
    sm: { value: "0 1px 3px 0 rgb(0 0 0 / 0.1)" },
    // ... shadow scale
  }
}
```

#### 2.2.8 Other Token Categories
- `letterSpacings`
- `lineHeights`
- `fontWeights`
- `borders`
- `durations`
- `easings`
- `zIndex`
- `opacity`
- `aspectRatios`
- `blurs`

### 2.3 Semantic Tokens

Semantic tokens reference raw tokens and can change based on conditions (like light/dark mode).

```typescript
semanticTokens: {
  colors: {
    // Simple reference
    danger: { value: "{colors.red.500}" },
    success: { value: "{colors.green.500}" },

    // Conditional (responsive to conditions)
    text: {
      value: {
        base: "{colors.gray.900}",
        _dark: "{colors.gray.100}"
      }
    },

    // Nested semantic tokens
    button: {
      primary: {
        DEFAULT: { value: "{colors.blue.500}" },
        hover: { value: "{colors.blue.600}" }
      }
    }
  }
}
```

**Important:** For nested tokens, use glob patterns in `staticCss` if they show as raw paths instead of CSS variables.

### 2.4 Breakpoints

```typescript
theme: {
  extend: {
    breakpoints: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1800px"
    }
  }
}
```

**Important:** Use consistent CSS units (all `px` or all `em`, don't mix).

### 2.5 Keyframes

```typescript
theme: {
  extend: {
    keyframes: {
      fadein: {
        "0%": { opacity: "0" },
        "100%": { opacity: "1" }
      },
      fadeout: {
        "0%": { opacity: "1" },
        "100%": { opacity: "0" }
      },
      spin: {
        from: { transform: "rotate(0deg)" },
        to: { transform: "rotate(360deg)" }
      }
    }
  }
}
```

### 2.6 Text Styles

Reusable typography presets:

```typescript
theme: {
  extend: {
    textStyles: {
      heading: {
        DEFAULT: {
          value: {
            fontFamily: "Inter",
            fontWeight: "bold",
            fontSize: "1.5rem",
            lineHeight: "1.2"
          }
        },
        // Nested variants
        lg: {
          value: {
            fontSize: "2rem",
            lineHeight: "1.1"
          }
        }
      }
    }
  }
}
```

**Usage:**
```typescript
css({ textStyle: "heading" })
css({ textStyle: "heading.lg" })
```

### 2.7 Layer Styles

Reusable style combinations:

```typescript
theme: {
  extend: {
    layerStyles: {
      card: {
        DEFAULT: {
          value: {
            background: "white",
            border: "1px solid",
            borderColor: "gray.200",
            borderRadius: "md",
            boxShadow: "sm",
            padding: "4"
          }
        }
      }
    }
  }
}
```

### 2.8 Animation Styles

Named animation combinations:

```typescript
theme: {
  extend: {
    animationStyles: {
      "slide-fade-in": {
        value: {
          animationName: "slideIn, fadeIn",
          animationDuration: "300ms, 300ms",
          animationTimingFunction: "ease-in-out"
        }
      },
      fade: {
        DEFAULT: {
          value: {
            animationName: "fade-in",
            animationDuration: "300ms"
          }
        }
      }
    }
  }
}
```

### 2.9 Recipes (Component Variants)

Config-based component styling with variants:

```typescript
theme: {
  extend: {
    recipes: {
      button: {
        className: "btn",
        description: "Button component styles",
        base: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center"
        },
        variants: {
          visual: {
            solid: { bg: "blue.500", color: "white" },
            outline: { borderWidth: "1px", borderColor: "blue.500" }
          },
          size: {
            sm: { padding: "2", fontSize: "sm" },
            md: { padding: "3", fontSize: "md" },
            lg: { padding: "4", fontSize: "lg" }
          }
        },
        defaultVariants: {
          visual: "solid",
          size: "md"
        }
      }
    }
  }
}
```

**Extending a preset recipe:**
```typescript
theme: {
  extend: {
    recipes: {
      button: {
        className: "something-else", // Override
        base: {
          color: "red", // Replace/add styles
          fontSize: "1.5rem"
        },
        variants: {
          // Add or extend variants
        }
      }
    }
  }
}
```

### 2.10 Slot Recipes (Multi-part Components)

For components with multiple styled parts:

```typescript
theme: {
  extend: {
    slotRecipes: {
      checkbox: {
        className: "checkbox",
        slots: ["root", "control", "label"],
        base: {
          root: { display: "flex", alignItems: "center" },
          control: { borderWidth: "1px" },
          label: { marginLeft: "2" }
        },
        variants: {
          size: {
            sm: {
              control: { width: "4", height: "4" },
              label: { fontSize: "sm" }
            },
            md: {
              control: { width: "5", height: "5" },
              label: { fontSize: "md" }
            }
          }
        }
      }
    }
  }
}
```

### 2.11 Container Queries

```typescript
theme: {
  extend: {
    containerNames: ["sidebar", "content"],
    containerSizes: {
      xs: "40em",
      sm: "60em",
      md: "80em"
    }
  }
}
```

### 2.12 Color Palette Control

```typescript
theme: {
  colorPalette: {
    enabled: true, // or false to disable
    include: ["gray", "blue", "red"], // Only these colors
    exclude: ["yellow", "orange"] // Exclude these colors
  }
}
```

---

## 3. Conditions (Conditional Styles)

Conditions enable responsive and state-based styling. They can be added to presets:

```typescript
conditions: {
  extend: {
    // Custom condition
    supportsGrid: '@supports (display: grid)',
    // Custom selector
    partiallyHidden: '&[data-state="partially-hidden"]'
  }
}
```

**Built-in conditions include:**
- Responsive: `sm`, `md`, `lg`, `xl`, `2xl`
- Dark mode: `_dark`, `_light`
- Pseudo-classes: `_hover`, `_focus`, `_active`, `_disabled`, `_checked`
- Pseudo-elements: `_before`, `_after`, `_placeholder`
- ARIA states: `_expanded`, `_selected`, `_pressed`
- Container queries: `@xs`, `@sm`, `@md`

---

## 4. Utilities (Custom CSS Properties)

Utilities enable custom CSS properties mapped to tokens or values.

### 4.1 Utility Structure

```typescript
utilities: {
  extend: {
    br: {
      className: "rounded",
      shorthand: "br", // Alias
      values: "radii", // Token category or enum
      transform(value) {
        return { borderRadius: value };
      }
    }
  }
}
```

### 4.2 Utility with Enum Values

```typescript
utilities: {
  extend: {
    borderX: {
      values: ["1px", "2px", "4px"],
      shorthand: "bx",
      transform(value, { token }) {
        return {
          borderInlineWidth: value,
          borderColor: token("colors.red.200")
        };
      }
    }
  }
}
```

### 4.3 Utility with Mapped Values

```typescript
utilities: {
  extend: {
    borderX: {
      values: { small: "2px", medium: "5px" },
      shorthand: "bx",
      transform(value, { token }) {
        return {
          borderTopWidth: value,
          borderTopColor: token("colors.gray.400")
        };
      }
    }
  }
}
```

### 4.4 Utility Transform Function

The transform function receives:
- `value` - The property value
- `args` - Object with:
  - `token(path)` - Get token CSS variable
  - `utils.colorMix(value)` - Color mix helper

---

## 5. Patterns (Layout Primitives)

Patterns are reusable layout abstractions.

### 5.1 Pattern Structure

```typescript
patterns: {
  extend: {
    scrollable: {
      description: "A container that allows for scrolling",
      properties: {
        direction: { type: "enum", value: ["horizontal", "vertical"] },
        hideScrollbar: { type: "boolean" }
      },
      defaultValues: {
        direction: "vertical",
        hideScrollbar: true
      },
      blocklist: ["overflow"], // Disallowed properties
      strict: false, // If true, only allow specified properties
      jsx: "Scrollable", // JSX component name
      jsxElement: "div", // Rendered element
      transform(props) {
        const { direction, hideScrollbar, ...rest } = props;
        return {
          overflow: "auto",
          height: direction === "horizontal" ? "100%" : "auto",
          width: direction === "vertical" ? "100%" : "auto",
          scrollbarWidth: hideScrollbar ? "none" : "auto",
          ...rest
        };
      }
    }
  }
}
```

### 5.2 Pattern Parameters

- `description` - Pattern description
- `properties` - Accepted properties with types
- `defaultValues` - Default property values
- `transform` - Function to convert properties to CSS
- `jsx` - JSX component name (pascal-case default)
- `jsxElement` - Rendered HTML element (default: `div`)
- `blocklist` - Disallowed properties for strict typing
- `strict` - Only allow specified properties (disallow CSS properties)

### 5.3 Built-in Patterns

Panda includes predefined patterns like:
- `stack`, `hstack`, `vstack`
- `wrap`
- `flex`, `grid`
- `container`, `center`
- `circle`, `square`
- `aspectRatio`
- `divider`

---

## 6. Global CSS

Set global styles and CSS variables:

```typescript
globalCss: {
  html: {
    "--global-font-body": "Inter, sans-serif",
    "--global-font-mono": "Mononoki Nerd Font, monospace",
    "--global-color-border": "colors.gray.400",
    lineHeight: "1.5"
  },
  body: {
    margin: 0,
    padding: 0
  },
  "*": {
    boxSizing: "border-box"
  }
}
```

---

## 7. Global Fontface

Define `@font-face` declarations globally:

```typescript
globalFontface: {
  Inter: {
    src: "url('/fonts/Inter.woff2') format('woff2')",
    fontWeight: "100 900",
    fontDisplay: "swap"
  }
}
```

---

## 8. Static CSS

Pre-generate CSS for specific values (use sparingly):

```typescript
staticCss: {
  recipes: "*", // Generate all recipe variants
  // OR
  recipes: {
    button: ["*"], // All button variants
    input: [{ size: ["sm", "md"] }] // Specific variants
  }
}
```

**Warning:** Compromises Panda's lean, usage-based CSS generation. Use only when necessary (e.g., Storybook).

---

## 9. Preset Merging & Extension

### 9.1 How Presets are Merged

![Preset Merging Flow](/stately-presets-merging.png)

**Default behavior:**
1. `@pandacss/preset-base` - ALWAYS included unless `eject: true`
2. `@pandacss/preset-panda` - Included by default ONLY if `presets` option not specified

**Custom presets:**
```typescript
import pandaPreset from "@pandacss/preset-panda";
import myPreset from "./my-preset";

export default defineConfig({
  presets: [pandaPreset, myPreset]
  // When you specify presets, you must include pandaPreset manually
});
```

### 9.2 Extending vs Overriding

**Extending (merge with existing):**
```typescript
theme: {
  extend: {
    colors: {
      primary: { value: "#ff0000" }
    }
  }
}
```

**Overriding (replace completely):**
```typescript
theme: {
  // No 'extend' - replaces all tokens
  tokens: {
    colors: {
      primary: { value: "#ff0000" }
    }
  }
}
```

### 9.3 Removing from a Preset

```typescript
import myPreset from '@acme/my-preset';

const { br, ...utilities } = myPreset.utilities;

export default defineConfig({
  presets: ['@acme/my-preset'],
  utilities: {
    extend: {
      ...utilities, // Keep other utilities
      // Add customizations
    }
  }
});
```

### 9.4 Ejecting from Base Presets

Use `eject: true` to prevent `@pandacss/preset-base` from being included:

```typescript
import { pandaBasePreset } from '@pandacss/preset-base';

const { stack, ...pandaBasePresetPatterns } = pandaBasePreset.patterns;

export default defineConfig({
  presets: ["@pandacss/preset-panda"],
  eject: true, // Prevent base preset
  patterns: {
    extend: {
      ...pandaBasePresetPatterns // Manually include what you want
    }
  }
});
```

---

## 10. Asynchronous Presets

Presets can be async functions:

```typescript
export default async function myPreset() {
  const roseColors = await getRoseColors();

  return definePreset({
    name: "my-preset",
    theme: {
      tokens: {
        colors: {
          rose: roseColors
        }
      }
    }
  });
}
```

**Usage:**
```typescript
import myPreset from "./my-preset";

export default defineConfig({
  presets: [myPreset()] // Call the function
});
```

---

## 11. Preset Hooks

Modify presets during resolution:

```typescript
hooks: {
  "preset:resolved": ({ utils, preset, name }) => {
    if (name === "@pandacss/preset-panda") {
      return utils.omit(preset, [
        "theme.tokens.colors",
        "theme.semanticTokens.colors"
      ]);
    }
  }
}
```

**Hook types:**
- `config:resolved` - Modify resolved config
- `preset:resolved` - Modify preset after resolution
- `tokens:created` - Customize token engine
- `utility:created` - Customize utility classnames
- `parser:before` - Transform source before parsing

---

## 12. Best Practices for Creating Presets

### 12.1 Naming
- Use unique, descriptive names
- Follow semantic naming conventions
- Use kebab-case for token names

### 12.2 Token Organization
- Use numeric scales (50-900) for colors
- Create semantic tokens for context (e.g., `danger`, `success`)
- Group related tokens logically
- Provide descriptions for complex tokens

### 12.3 Recipes & Patterns
- Define clear, reusable component styles
- Use variants for different states/sizes
- Provide sensible default variants
- Document usage in descriptions

### 12.4 Extensibility
- Use `extend` to allow merging
- Avoid overly restrictive configurations
- Provide escape hatches via utilities
- Document customization points

### 12.5 Distribution
- Export as NPM package for reusability
- Include TypeScript types
- Provide clear documentation
- Version semantic changes appropriately

### 12.6 Example Library Preset

```typescript
// src/index.ts
import { definePreset } from "@pandacss/dev";

export const acmePreset = definePreset({
  name: "acme-preset",
  theme: {
    extend: {
      tokens: {
        colors: { primary: { value: "blue.500" } }
      },
      recipes: {
        button: {
          // ... button recipe
        }
      }
    }
  }
});
```

**Consumer usage:**
```typescript
import { acmePreset } from "acme-design-system";

export default defineConfig({
  presets: [acmePreset]
});
```

---

## 13. Preset Type Definition

Based on the documentation, the `Preset` type from `@pandacss/types` includes:

```typescript
interface Preset {
  name: string;
  theme?: {
    extend?: {
      tokens?: TokenConfig;
      semanticTokens?: SemanticTokenConfig;
      breakpoints?: BreakpointConfig;
      keyframes?: KeyframesConfig;
      textStyles?: TextStyleConfig;
      layerStyles?: LayerStyleConfig;
      animationStyles?: AnimationStyleConfig;
      recipes?: RecipeConfig;
      slotRecipes?: SlotRecipeConfig;
      containerNames?: string[];
      containerSizes?: Record<string, string>;
      colorPalette?: ColorPaletteConfig;
    };
    // OR omit extend to override
    tokens?: TokenConfig;
    semanticTokens?: SemanticTokenConfig;
    // ... etc
  };
  conditions?: Record<string, string>;
  utilities?: {
    extend?: Record<string, UtilityConfig>;
  };
  patterns?: {
    extend?: Record<string, PatternConfig>;
  };
  globalCss?: GlobalCssConfig;
  globalFontface?: GlobalFontfaceConfig;
  staticCss?: StaticCssConfig;
}
```

---

## 14. Key Takeaways

1. **Presets are reusable configurations** - Share tokens, utilities, patterns across projects
2. **Use `definePreset`** - Provides proper typing and validation
3. **Every preset needs a unique name** - Critical for merging and identification
4. **Extend vs Override** - Use `extend` to merge, omit to replace
5. **7 main configuration areas** - theme, conditions, utilities, patterns, globalCss, globalFontface, staticCss
6. **Theme is the powerhouse** - Contains tokens, recipes, styles, and more
7. **Semantic tokens for theming** - Use for dark mode, responsive values
8. **Recipes for components** - Variant-based component styling
9. **Patterns for layouts** - Reusable layout abstractions
10. **Preset merging is deep** - Configurations merge intelligently
11. **Can be asynchronous** - Load data dynamically if needed
12. **Hooks for customization** - Modify presets during resolution

---

## References

- [PandaCSS Documentation](https://panda-css.com)
- [Presets Guide](https://panda-css.com/docs/customization/presets)
- [Theme Customization](https://panda-css.com/docs/customization/theme)
- [Patterns](https://panda-css.com/docs/concepts/patterns)
- [Recipes](https://panda-css.com/docs/concepts/recipes)
- [@pandacss/types](https://www.npmjs.com/package/@pandacss/types)

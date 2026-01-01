/**
 * Type definitions for PandaCSS Preset Boilerplate
 *
 * This file provides comprehensive TypeScript types for building
 * PandaCSS presets with excellent developer experience.
 *
 * Features TypeScript 5.x capabilities:
 * - Const type parameters for better inference
 * - satisfies operator for type validation
 * - NoInfer for preventing unwanted inference
 * - Template literal types for token paths
 * - Advanced utility types for DX
 */

import type {
  Preset,
  Tokens,
  SemanticTokens,
  TokenDataTypes,
  Token,
  SemanticToken,
  RecipeConfig,
  RecipeVariantRecord,
  RecipeDefinition,
  SlotRecipeConfig,
  SlotRecipeVariantRecord,
  SlotRecipeDefinition,
  PatternConfig,
  PatternProperties,
  PatternProperty,
  UtilityConfig,
  Conditions,
  GlobalStyleObject,
  SystemStyleObject,
  Theme,
  TextStyles,
  LayerStyles,
  AnimationStyles,
  CssKeyframes,
} from "@pandacss/types";

// ============================================================================
// Core Preset Types with Generic Extension Support
// ============================================================================

/**
 * Options for configuring a PandaCSS preset with extensibility
 * @template TTokens - Custom token schema for type-safe token definitions
 * @template TSemanticTokens - Custom semantic token schema
 * @template TRecipes - Custom recipe definitions
 */
export interface PresetOptions<
  TTokens extends Tokens = Tokens,
  TSemanticTokens extends SemanticTokens = SemanticTokens,
  TRecipes extends Record<string, RecipeConfig> = Record<string, RecipeConfig>
> {
  /**
   * Presets to extend from
   * Can be preset names (strings), Preset objects, or Promise<Preset>
   */
  presets?: Array<string | Preset | Promise<Preset>>;

  /**
   * Design tokens for the preset
   * Defines the raw values used throughout your design system
   */
  tokens?: TTokens;

  /**
   * Semantic tokens that reference base tokens
   * Provides contextual meaning and supports conditions (dark mode, etc.)
   */
  semanticTokens?: TSemanticTokens;

  /**
   * Recipe definitions for component variants
   * Define multi-variant component styles
   */
  recipes?: TRecipes;

  /**
   * Slot recipe definitions for multi-part components
   * Define styles for component parts (slots)
   */
  slotRecipes?: Record<string, SlotRecipeConfig>;

  /**
   * Pattern definitions for common layouts
   * Define reusable layout patterns (stack, flex, grid, etc.)
   */
  patterns?: Record<string, PatternConfig>;

  /**
   * Utility definitions for CSS properties
   * Define custom CSS utilities
   */
  utilities?: UtilityConfig;

  /**
   * Condition definitions (media queries, selectors)
   * @example { hover: "&:hover", dark: ".dark &" }
   */
  conditions?: Conditions;

  /**
   * Global CSS styles applied to the document
   */
  globalCss?: GlobalStyleObject;

  /**
   * Text style compositions
   * Define reusable typography styles
   */
  textStyles?: TextStyles;

  /**
   * Layer style compositions
   * Define reusable layer effects (shadows, borders, etc.)
   */
  layerStyles?: LayerStyles;

  /**
   * Animation style compositions
   * Define reusable animation configurations
   */
  animationStyles?: AnimationStyles;

  /**
   * CSS keyframe definitions
   * Define custom animations
   */
  keyframes?: CssKeyframes;

  /**
   * Responsive breakpoints
   * @example { sm: '640px', md: '768px', lg: '1024px' }
   */
  breakpoints?: Record<string, string>;

  /**
   * Enable debug logging for preset operations
   * @default false
   */
  debug?: boolean;
}

/**
 * Extended preset configuration with all options
 * @template TOptions - Custom preset options type
 */
export interface CreatePresetOptions<
  TOptions extends PresetOptions = PresetOptions
> extends TOptions {
  /**
   * The unique name of the preset (should be npm package name)
   * @example "@myorg/panda-preset-awesome"
   */
  name: string;

  /**
   * Optional description of what the preset provides
   */
  description?: string;
}

// ============================================================================
// Token Helper Types
// ============================================================================

/**
 * Helper type for defining color tokens with autocomplete
 * @example ColorToken<'primary', '#ff0000'>
 */
export type ColorToken<
  TName extends string = string,
  TValue extends string = string
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining spacing tokens
 * @example SpacingToken<'4', '1rem'>
 */
export type SpacingToken<
  TName extends string = string,
  TValue extends string | number = string | number
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining size tokens
 * @example SizeToken<'full', '100%'>
 */
export type SizeToken<
  TName extends string = string,
  TValue extends string = string
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining font tokens
 * @example FontToken<'body', 'Inter, sans-serif'>
 */
export type FontToken<
  TName extends string = string,
  TValue extends string | string[] = string | string[]
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining font size tokens
 * @example FontSizeToken<'lg', '1.125rem'>
 */
export type FontSizeToken<
  TName extends string = string,
  TValue extends string = string
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining font weight tokens
 * @example FontWeightToken<'bold', 700>
 */
export type FontWeightToken<
  TName extends string = string,
  TValue extends string | number = string | number
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining line height tokens
 * @example LineHeightToken<'tight', 1.25>
 */
export type LineHeightToken<
  TName extends string = string,
  TValue extends string | number = string | number
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining radius tokens
 * @example RadiusToken<'md', '0.375rem'>
 */
export type RadiusToken<
  TName extends string = string,
  TValue extends string = string
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining shadow tokens
 * @example ShadowToken<'lg', '0 10px 15px -3px rgb(0 0 0 / 0.1)'>
 */
export type ShadowToken<
  TName extends string = string,
  TValue extends string = string
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining duration tokens (for animations)
 * @example DurationToken<'fast', '150ms'>
 */
export type DurationToken<
  TName extends string = string,
  TValue extends string = string
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining easing tokens (animation timing functions)
 * @example EasingToken<'in-out', 'cubic-bezier(0.4, 0, 0.2, 1)'>
 */
export type EasingToken<
  TName extends string = string,
  TValue extends string | number[] = string | number[]
> = {
  [K in TName]: Token<TValue>;
};

/**
 * Helper type for defining z-index tokens
 * @example ZIndexToken<'modal', 1000>
 */
export type ZIndexToken<
  TName extends string = string,
  TValue extends string | number = string | number
> = {
  [K in TName]: Token<TValue>;
};

// ============================================================================
// Semantic Token Helper Types
// ============================================================================

/**
 * Helper type for defining semantic color tokens with conditions
 * @example SemanticColorToken<'primary', { default: '{colors.blue.500}', _dark: '{colors.blue.400}' }>
 */
export type SemanticColorToken<
  TName extends string = string,
  TValue extends Record<string, string> = Record<string, string>,
  TCondition extends string = string
> = {
  [K in TName]: SemanticToken<string, TCondition> & { value: TValue };
};

/**
 * Create a typed semantic token value with conditions
 * @example createSemanticValue({ default: '{colors.primary}', _dark: '{colors.primary.dark}' })
 */
export type SemanticTokenValue<T extends string = string> = {
  default: T;
  [condition: string]: T;
};

/**
 * Type-safe reference to a base token
 * @example TokenReference<'colors.primary.500'> results in '{colors.primary.500}'
 */
export type TokenReference<T extends string> = `{${T}}`;

// ============================================================================
// Recipe Builder Types
// ============================================================================

/**
 * Recipe builder with fluent API for excellent DX
 * @template TVariants - Variant definitions
 */
export interface RecipeBuilder<TVariants extends RecipeVariantRecord = RecipeVariantRecord> {
  /**
   * Set the base styles for the recipe
   */
  base(styles: SystemStyleObject): this;

  /**
   * Define recipe variants
   */
  variants<T extends RecipeVariantRecord>(variants: T): RecipeBuilder<T>;

  /**
   * Set default variant values
   */
  defaultVariants(defaults: Partial<RecipeDefinition<TVariants>["defaultVariants"]>): this;

  /**
   * Add compound variants (styles for variant combinations)
   */
  compoundVariants(compounds: RecipeDefinition<TVariants>["compoundVariants"]): this;

  /**
   * Set the CSS class name for the recipe
   */
  className(name: string): this;

  /**
   * Set description for JSDoc
   */
  description(desc: string): this;

  /**
   * Specify JSX elements to track
   */
  jsx(elements: Array<string | RegExp>): this;

  /**
   * Build the final recipe config
   */
  build(): RecipeConfig<TVariants>;
}

/**
 * Slot recipe builder for multi-part components
 * @template TSlots - Slot names
 * @template TVariants - Variant definitions
 */
export interface SlotRecipeBuilder<
  TSlots extends string = string,
  TVariants extends SlotRecipeVariantRecord<TSlots> = SlotRecipeVariantRecord<TSlots>
> {
  /**
   * Define the component slots
   */
  slots<S extends string>(slots: readonly S[]): SlotRecipeBuilder<S, SlotRecipeVariantRecord<S>>;

  /**
   * Set base styles for each slot
   */
  base(styles: Partial<Record<TSlots, SystemStyleObject>>): this;

  /**
   * Define slot recipe variants
   */
  variants<T extends SlotRecipeVariantRecord<TSlots>>(variants: T): SlotRecipeBuilder<TSlots, T>;

  /**
   * Set default variant values
   */
  defaultVariants(defaults: Partial<SlotRecipeDefinition<TSlots, TVariants>["defaultVariants"]>): this;

  /**
   * Add compound variants
   */
  compoundVariants(compounds: SlotRecipeDefinition<TSlots, TVariants>["compoundVariants"]): this;

  /**
   * Set the CSS class name
   */
  className(name: string): this;

  /**
   * Set description for JSDoc
   */
  description(desc: string): this;

  /**
   * Build the final slot recipe config
   */
  build(): SlotRecipeConfig<TSlots, TVariants>;
}

// ============================================================================
// Pattern Helper Types
// ============================================================================

/**
 * Pattern property helper for defining custom pattern properties
 */
export type PatternPropertyHelper = {
  /**
   * CSS property reference
   * @example property('color')
   */
  property: (prop: string) => PatternProperty;

  /**
   * Enum of specific values
   * @example enum(['horizontal', 'vertical'])
   */
  enum: (values: string[]) => PatternProperty;

  /**
   * Token reference
   * @example token('colors', 'backgroundColor')
   */
  token: (category: keyof TokenDataTypes, cssProp?: string) => PatternProperty;

  /**
   * String type
   */
  string: () => PatternProperty;

  /**
   * Boolean type
   */
  boolean: () => PatternProperty;

  /**
   * Number type
   */
  number: () => PatternProperty;
};

/**
 * Pattern builder with fluent API
 * @template TProps - Pattern property definitions
 */
export interface PatternBuilder<TProps extends PatternProperties = PatternProperties> {
  /**
   * Set pattern description
   */
  description(desc: string): this;

  /**
   * Define pattern properties
   */
  properties<T extends PatternProperties>(props: T): PatternBuilder<T>;

  /**
   * Set default property values
   */
  defaultValues(defaults: PatternConfig<TProps>["defaultValues"]): this;

  /**
   * Define the transform function
   */
  transform(fn: PatternConfig<TProps>["transform"]): this;

  /**
   * Set the JSX element name
   * @default 'div'
   */
  jsxElement(element: string): this;

  /**
   * Specify JSX elements to track
   */
  jsx(elements: Array<string | RegExp>): this;

  /**
   * Enable strict mode (only allow defined properties)
   */
  strict(enabled?: boolean): this;

  /**
   * Build the final pattern config
   */
  build(): PatternConfig<TProps>;
}

// ============================================================================
// Utility Helper Types
// ============================================================================

/**
 * Utility definition helper for creating CSS utilities
 */
export interface UtilityDefinition {
  /**
   * CSS properties this utility maps to
   */
  properties?: string | string[];

  /**
   * Transform the value before applying
   */
  transform?: (value: any, args?: any) => any;

  /**
   * CSS property values (for autocomplete)
   */
  values?: Record<string, any> | string[];

  /**
   * Token category to reference
   */
  token?: keyof TokenDataTypes;

  /**
   * Shorthand property names
   */
  shorthand?: string | string[];

  /**
   * Class name prefix
   */
  className?: string;
}

/**
 * Builder for creating utility definitions
 */
export interface UtilityBuilder {
  /**
   * Define CSS properties
   */
  properties(...props: string[]): this;

  /**
   * Reference a token category
   */
  token(category: keyof TokenDataTypes): this;

  /**
   * Add value transform function
   */
  transform(fn: (value: any) => any): this;

  /**
   * Define allowed values
   */
  values(vals: Record<string, any> | string[]): this;

  /**
   * Add shorthand aliases
   */
  shorthand(...names: string[]): this;

  /**
   * Build the utility definition
   */
  build(): UtilityDefinition;
}

// ============================================================================
// Preset Factory Types
// ============================================================================

/**
 * Factory function to create a typed preset
 * @template TOptions - Custom preset options type
 */
export type PresetFactory<TOptions extends PresetOptions = PresetOptions> = (
  options?: Partial<TOptions>
) => Preset;

/**
 * Preset builder with fluent API for better DX
 * @template TOptions - Custom preset options type
 */
export interface PresetBuilder<TOptions extends PresetOptions = PresetOptions> {
  /**
   * Set preset name
   */
  name(name: string): this;

  /**
   * Set preset description
   */
  description(desc: string): this;

  /**
   * Add design tokens
   */
  tokens(tokens: TOptions["tokens"]): this;

  /**
   * Add semantic tokens
   */
  semanticTokens(tokens: TOptions["semanticTokens"]): this;

  /**
   * Add recipes
   */
  recipes(recipes: TOptions["recipes"]): this;

  /**
   * Add slot recipes
   */
  slotRecipes(recipes: TOptions["slotRecipes"]): this;

  /**
   * Add patterns
   */
  patterns(patterns: TOptions["patterns"]): this;

  /**
   * Add utilities
   */
  utilities(utilities: TOptions["utilities"]): this;

  /**
   * Add conditions
   */
  conditions(conditions: TOptions["conditions"]): this;

  /**
   * Add global CSS
   */
  globalCss(css: TOptions["globalCss"]): this;

  /**
   * Add text styles
   */
  textStyles(styles: TOptions["textStyles"]): this;

  /**
   * Add layer styles
   */
  layerStyles(styles: TOptions["layerStyles"]): this;

  /**
   * Add animation styles
   */
  animationStyles(styles: TOptions["animationStyles"]): this;

  /**
   * Add keyframes
   */
  keyframes(keyframes: TOptions["keyframes"]): this;

  /**
   * Add breakpoints
   */
  breakpoints(breakpoints: TOptions["breakpoints"]): this;

  /**
   * Extend from other presets
   */
  extend(...presets: Array<string | Preset>): this;

  /**
   * Build the final preset object
   */
  build(): Preset;
}

// ============================================================================
// Advanced TypeScript 5.x Utility Types
// ============================================================================

/**
 * NoInfer helper to prevent unwanted type inference in generics
 * Useful for constraining generic parameters
 */
export type NoInfer<T> = [T][T extends unknown ? 0 : never];

/**
 * Prettify complex types for better IDE tooltips
 * Flattens intersection types for readability
 */
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

/**
 * Deep partial type for nested objects
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Deep readonly type
 */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

/**
 * Make specific properties required
 */
export type RequireKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Make specific properties optional
 */
export type OptionalKeys<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Require at least one property from a set
 * @example RequireAtLeastOne<{a?: string, b?: number}, 'a' | 'b'>
 */
export type RequireAtLeastOne<T, Keys extends keyof T = keyof T> = Pick<
  T,
  Exclude<keyof T, Keys>
> &
  {
    [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>>;
  }[Keys];

/**
 * Require exactly one property from a set (XOR)
 * @example RequireExactlyOne<{a?: string, b?: number}, 'a' | 'b'>
 */
export type RequireExactlyOne<T, Keys extends keyof T = keyof T> = Pick<
  T,
  Exclude<keyof T, Keys>
> &
  {
    [K in Keys]-?: Required<Pick<T, K>> & Partial<Record<Exclude<Keys, K>, never>>;
  }[Keys];

/**
 * Type-safe omit that preserves the rest of the object structure
 */
export type StrictOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

/**
 * Type-safe pick that ensures keys exist
 */
export type StrictPick<T, K extends keyof T> = Pick<T, K>;

/**
 * Make all properties mutable (removes readonly)
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/**
 * Extract async return type (unwrap Promise)
 */
export type AsyncReturnType<T extends (...args: any) => Promise<any>> = T extends (
  ...args: any
) => Promise<infer R>
  ? R
  : never;

/**
 * Make properties readonly conditionally
 */
export type ConditionalReadonly<T, K extends keyof T> = Omit<T, K> & Readonly<Pick<T, K>>;

/**
 * Extract only function properties from a type
 */
export type FunctionProperties<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any ? K : never;
}[keyof T];

/**
 * Merge two types with the second overriding the first
 */
export type Merge<T, U> = Omit<T, keyof U> & U;

/**
 * Recursive partial that works with nested objects and arrays
 */
export type RecursivePartial<T> = {
  [P in keyof T]?: T[P] extends (infer U)[]
    ? RecursivePartial<U>[]
    : T[P] extends object
    ? RecursivePartial<T[P]>
    : T[P];
};

// ============================================================================
// Type Guards and Validators
// ============================================================================

/**
 * Type guard to check if a value is a valid token
 */
export function isToken(value: unknown): value is Token {
  return (
    typeof value === "object" &&
    value !== null &&
    "value" in value
  );
}

/**
 * Type guard to check if a value is a valid semantic token
 */
export function isSemanticToken(value: unknown): value is SemanticToken {
  return (
    typeof value === "object" &&
    value !== null &&
    "value" in value &&
    typeof (value as any).value === "object"
  );
}

/**
 * Type guard for Preset
 */
export function isPreset(value: unknown): value is Preset {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof (value as any).name === "string"
  );
}

/**
 * Type guard for RecipeConfig
 */
export function isRecipeConfig(value: unknown): value is RecipeConfig {
  return (
    typeof value === "object" &&
    value !== null &&
    "className" in value
  );
}

/**
 * Type guard for SlotRecipeConfig
 */
export function isSlotRecipeConfig(value: unknown): value is SlotRecipeConfig {
  return (
    typeof value === "object" &&
    value !== null &&
    "slots" in value &&
    Array.isArray((value as any).slots)
  );
}

/**
 * Type guard for PatternConfig
 */
export function isPatternConfig(value: unknown): value is PatternConfig {
  return (
    typeof value === "object" &&
    value !== null &&
    ("properties" in value || "transform" in value)
  );
}

// ============================================================================
// Helper Functions for Creating Typed Definitions
// ============================================================================

/**
 * Create a type-safe token definition
 * @example defineToken({ value: '#ff0000', description: 'Primary red color' })
 */
export function defineToken<T>(token: Token<T>): Token<T> {
  return token;
}

/**
 * Create a type-safe semantic token definition
 * @example defineSemanticToken({ value: { default: '{colors.red.500}', _dark: '{colors.red.400}' } })
 */
export function defineSemanticToken<T extends string, C extends string = string>(
  token: SemanticToken<T, C>
): SemanticToken<T, C> {
  return token;
}

/**
 * Create a type-safe recipe definition
 * @example defineRecipe({ base: { color: 'red' }, variants: { ... } })
 */
export function defineRecipe<T extends RecipeVariantRecord>(
  recipe: RecipeConfig<T>
): RecipeConfig<T> {
  return recipe;
}

/**
 * Create a type-safe slot recipe definition
 * @example defineSlotRecipe({ slots: ['root', 'label'], base: { ... } })
 */
export function defineSlotRecipe<S extends string, T extends SlotRecipeVariantRecord<S>>(
  recipe: SlotRecipeConfig<S, T>
): SlotRecipeConfig<S, T> {
  return recipe;
}

/**
 * Create a type-safe pattern definition
 * @example definePattern({ description: 'Stack layout', properties: { ... } })
 */
export function definePattern<T extends PatternProperties>(
  pattern: PatternConfig<T>
): PatternConfig<T> {
  return pattern;
}

/**
 * Create a type-safe preset definition
 * @example definePreset({ name: '@myorg/preset', tokens: { ... } })
 */
export function definePreset<T extends PresetOptions>(
  preset: CreatePresetOptions<T>
): Preset {
  return preset as Preset;
}

/**
 * Create a token reference string
 * @example tokenRef('colors.primary.500') // returns '{colors.primary.500}'
 */
export function tokenRef<T extends string>(path: T): TokenReference<T> {
  return `{${path}}` as TokenReference<T>;
}

// ============================================================================
// Re-exports for convenience
// ============================================================================

export type {
  // Core types from @pandacss/types
  Preset,
  Tokens,
  SemanticTokens,
  Token,
  SemanticToken,
  TokenDataTypes,
  RecipeConfig,
  RecipeVariantRecord,
  RecipeDefinition,
  SlotRecipeConfig,
  SlotRecipeVariantRecord,
  SlotRecipeDefinition,
  PatternConfig,
  PatternProperties,
  PatternProperty,
  UtilityConfig,
  Conditions,
  GlobalStyleObject,
  SystemStyleObject,
  Theme,
  TextStyles,
  LayerStyles,
  AnimationStyles,
  CssKeyframes,
};

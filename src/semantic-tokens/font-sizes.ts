import { defineSemanticTokens, type SemanticTokens } from "@pandacss/dev";

/**
 * Font size tokens.
 */
export const fontSizes: SemanticTokens["fontSizes"] =
  defineSemanticTokens.fontSizes({
    "3xs": { value: "{fontSizes.-3}" },
    "2xs": {
      value: "{fontSizes.-2}",
    },
    xs: {
      value: "{fontSizes.-1}",
    },
    sm: {
      value: "{fontSizes.0}",
    },
    md: {
      value: "{fontSizes.1}",
    },
    lg: {
      value: "{fontSizes.2}",
    },
    xl: { value: "{fontSizes.3}" },
    "2xl": { value: "{fontSizes.4}" },
    "3xl": { value: "{fontSizes.5}" },
    "4xl": { value: "{fontSizes.6}" },
    "5xl": { value: "{fontSizes.7}" },
    "6xl": { value: "{fontSizes.8}" },
    "7xl": { value: "{fontSizes.9}" },
    "8xl": { value: "{fontSizes.10}" },
  });

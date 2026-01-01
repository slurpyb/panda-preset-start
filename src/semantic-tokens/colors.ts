import { defineSemanticTokens, type SemanticTokens } from "@pandacss/dev";
import { baseUISemanticTokens } from "../lib/colors/index.ts";

/**
 * Semantic Color Tokens
 *
 * Base semantic tokens for UI elements (bg, fg, border).
 * For complete color scales with light/dark mode support,
 * use createRadixColors() to generate semantic tokens dynamically.
 *
 * @see ../lib/colors for Radix and Rampensau color generation utilities
 */
export const colors: SemanticTokens["colors"] = defineSemanticTokens.colors({
  ...baseUISemanticTokens,
});

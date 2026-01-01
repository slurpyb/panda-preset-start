import { definePreset } from "@pandacss/dev";
import * as utilities from "./utilities";
import * as patterns from "./patterns";
import * as tokens from "./tokens";
import * as semanticTokens from "./semantic-tokens";
import { globalStyles as globalCss } from "./styles";

export const preset = definePreset({
  name: "@slurpyb/preset-utopia",
  utilities,
  patterns,
  theme: {
    extend: {
      tokens,
      semanticTokens,
    },
  },
  globalCss,
});

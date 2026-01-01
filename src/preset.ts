import { definePreset } from "@pandacss/dev";
import { breakpoints } from "./breakpoints";
import { globalFontface } from "./font-faces";
import { textStyles, layerStyles, animationStyles, globalStyles as globalCss } from "./styles";
import { containerNames, containerSizes } from "./containers";
import * as recipes from "./recipes";
import * as slotRecipes from "./slot-recipes";
import * as tokens from "./tokens";
import * as semanticTokens from "./semantic-tokens";
import * as patterns from "./patterns";
import * as utilities from "./utilities";
import { conditions } from "./conditions";
import { keyframes } from "./keyframes";
import { globalVars } from "./global-vars";

export const preset = definePreset({
  name: "name-here",

  conditions,
  utilities,
  patterns,
  theme: {
    extend: {
      keyframes,
      breakpoints,
      tokens,
      semanticTokens,
      recipes,
      slotRecipes,
      textStyles,
      animationStyles,
      layerStyles,
      containerNames,
      containerSizes,
    },
  },

  globalVars,
  globalCss,
  globalFontface,
});

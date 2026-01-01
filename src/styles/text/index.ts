import { defineTextStyles } from "@pandacss/dev";
import { headingTextStyles } from "./headings";
import { textElementStyles } from "./text-elements";
import { globalTextStyles } from "./global";

export const textStyles = defineTextStyles({
  ...globalTextStyles,
  ...headingTextStyles,
  ...textElementStyles,
});

// export { headingTextStyles, textElementStyles, globalTextStyles }

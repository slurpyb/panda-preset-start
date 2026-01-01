/**
 * Custom utilities for your preset
 *
 * Example:
 * ```ts
 * import { defineUtility } from "@pandacss/dev";
 *
 * export const flow = defineUtility({
 *   className: "flow",
 *   shorthand: ["flow", "fl"],
 *   values: "spacing",
 *   transform(value) {
 *     return {
 *       "& >*+*": {
 *         marginBlockStart: value,
 *       },
 *     };
 *   },
 * });
 * ```
 */

import { spaceX } from "./spaceX";
import { spaceY } from "./spaceY";

export { spaceX, spaceY };

export const utilities = {
  spaceX,
  spaceY,
};

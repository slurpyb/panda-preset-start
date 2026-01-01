import { defineUtility } from "@pandacss/dev";

export const spaceX = defineUtility({
  className: "spaceX",
  transform(value: string) {
    return {
      "& > * + *": {
        marginLeft: value,
      },
    };
  },
});

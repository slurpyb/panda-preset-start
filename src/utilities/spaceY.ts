import { defineUtility } from "@pandacss/dev";

export const spaceY = defineUtility({
  className: "spaceY",
  transform(value: string) {
    return {
      "& > * + *": {
        marginTop: value,
      },
    };
  },
});

type Breakpoint = `${string}${"px" | "rem" | "em"}`;

type Breakpoints = Record<string, Breakpoint>;

export const breakpoints: Breakpoints = {
  // xs: '375px',
  // sm: '536px',
  // md: '768px',
  // lg: '1024px',
  // xl: '1280px',
  // '2xl': '1450px',
};

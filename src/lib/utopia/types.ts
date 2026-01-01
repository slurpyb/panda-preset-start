/**
 * Utopia.fyi fluid type scale and spacing types
 * Ported from utopia-core by Trys Mudford
 * @see https://github.com/trys/utopia-core
 */

/**
 * Relative unit basis for fluid calculations
 * - viewport: Uses 'vi' (viewport inline size)
 * - viewport-width: Uses 'vw' (viewport width)
 * - container: Uses 'cqi' (container query inline size)
 */
export type UtopiaRelativeTo = 'viewport' | 'container' | 'viewport-width';

/**
 * Label style for type scale steps
 * - utopia: Uses step numbers (0, 1, 2, -1, etc.)
 * - tailwind: Uses sm, base, lg, xl, 2xl, etc.
 * - tshirt: Uses s, m, l, xl, 2xl, etc.
 */
export type UtopiaLabelStyle = 'utopia' | 'tailwind' | 'tshirt';

/**
 * Configuration for calculating a fluid type scale
 */
export interface UtopiaTypeConfig {
  /** Minimum viewport width (px) */
  minWidth: number;
  /** Maximum viewport width (px) */
  maxWidth: number;
  /** Minimum font size (px) */
  minFontSize: number;
  /** Maximum font size (px) */
  maxFontSize: number;
  /** Type scale ratio at minimum width (e.g., 1.2 for minor third) */
  minTypeScale: number;
  /** Type scale ratio at maximum width (e.g., 1.25 for major third) */
  maxTypeScale: number;
  /** Number of negative steps below base (default: 0) */
  negativeSteps?: number;
  /** Number of positive steps above base (default: 0) */
  positiveSteps?: number;
  /** Relative unit basis for fluid calculations */
  relativeTo?: UtopiaRelativeTo;
  /** Label style for step names */
  labelStyle?: UtopiaLabelStyle;
}

/**
 * A single step in the type scale
 */
export interface UtopiaStep {
  /** Step index (0 = base, positive = larger, negative = smaller) */
  step: number;
  /** Step label (based on labelStyle) */
  label: string;
  /** Font size at minimum viewport (px) */
  minFontSize: number;
  /** Font size at maximum viewport (px) */
  maxFontSize: number;
  /** WCAG 1.4.4 violation range if step fails zoom test */
  wcagViolation?: {
    from: number;
    to: number;
  } | null;
  /** CSS clamp() function for fluid sizing */
  clamp: string;
}

/**
 * Configuration for calculating a fluid space scale
 */
export interface UtopiaSpaceConfig {
  /** Minimum viewport width (px) */
  minWidth: number;
  /** Maximum viewport width (px) */
  maxWidth: number;
  /** Base size at minimum viewport (px) */
  minSize: number;
  /** Base size at maximum viewport (px) */
  maxSize: number;
  /** Multipliers for negative steps (e.g., [0.75, 0.5, 0.25]) */
  negativeSteps?: number[];
  /** Multipliers for positive steps (e.g., [1.5, 2, 3, 4, 6]) */
  positiveSteps?: number[];
  /** Custom size pairs (e.g., ['s-l', '2xl-4xl']) */
  customSizes?: string[];
  /** Relative unit basis for fluid calculations */
  relativeTo?: UtopiaRelativeTo;
}

/**
 * A single size in the space scale
 */
export interface UtopiaSize {
  /** Size label (e.g., 's', 'm', 'l', 'xl') */
  label: string;
  /** Size at minimum viewport (px) */
  minSize: number;
  /** Size at maximum viewport (px) */
  maxSize: number;
  /** CSS clamp() function in rem */
  clamp: string;
  /** CSS clamp() function in px */
  clampPx: string;
  /** Multiplier from base size */
  multiplier: number;
}

/**
 * Complete space scale with all size types
 */
export interface UtopiaSpaceScale {
  /** Individual sizes (3xs to 5xl) */
  sizes: UtopiaSize[];
  /** Adjacent size pairs (s-m, m-l, etc.) */
  oneUpPairs: UtopiaSize[];
  /** Custom size pairs (s-l, 2xl-4xl, etc.) */
  customPairs: UtopiaSize[];
}

/**
 * Configuration for calculating multiple clamps
 */
export interface UtopiaClampsConfig {
  /** Minimum viewport width (px) */
  minWidth: number;
  /** Maximum viewport width (px) */
  maxWidth: number;
  /** Array of [minSize, maxSize] pairs (px) */
  pairs: [number, number][];
  /** Relative unit basis for fluid calculations */
  relativeTo?: UtopiaRelativeTo;
}

/**
 * Configuration for calculating a single clamp
 */
export interface UtopiaClampConfig {
  /** Minimum viewport width (px) */
  minWidth: number;
  /** Maximum viewport width (px) */
  maxWidth: number;
  /** Size at minimum viewport (px) */
  minSize: number;
  /** Size at maximum viewport (px) */
  maxSize: number;
  /** Use px instead of rem */
  usePx?: boolean;
  /** Relative unit basis for fluid calculations */
  relativeTo?: UtopiaRelativeTo;
}

/**
 * A calculated clamp value
 */
export interface UtopiaClamp {
  /** Label describing the clamp (e.g., '16-48') */
  label: string;
  /** CSS clamp() function */
  clamp: string;
}

/**
 * Preset configuration for Utopia fluid system
 */
export interface UtopiaPresetConfig {
  /** Minimum viewport width (default: 320) */
  minWidth?: number;
  /** Maximum viewport width (default: 1240) */
  maxWidth?: number;

  /** Type scale configuration */
  type?: {
    /** Minimum font size in px (default: 18) */
    minFontSize?: number;
    /** Maximum font size in px (default: 20) */
    maxFontSize?: number;
    /** Type scale ratio at min viewport (default: 1.2 - minor third) */
    minTypeScale?: number;
    /** Type scale ratio at max viewport (default: 1.25 - major third) */
    maxTypeScale?: number;
    /** Number of smaller steps (default: 2) */
    negativeSteps?: number;
    /** Number of larger steps (default: 5) */
    positiveSteps?: number;
    /** Label style (default: 'tailwind') */
    labelStyle?: UtopiaLabelStyle;
  };

  /** Space scale configuration */
  space?: {
    /** Base size at min viewport in px (default: 18) */
    minSize?: number;
    /** Base size at max viewport in px (default: 20) */
    maxSize?: number;
    /** Multipliers for smaller sizes (default: [0.75, 0.5, 0.25]) */
    negativeSteps?: number[];
    /** Multipliers for larger sizes (default: [1.5, 2, 3, 4, 6]) */
    positiveSteps?: number[];
    /** Custom size pairs to generate */
    customSizes?: string[];
  };

  /** Relative unit basis (default: 'viewport-width') */
  relativeTo?: UtopiaRelativeTo;

  /** Include one-up pairs in spacing tokens (default: true) */
  includeOneUpPairs?: boolean;

  /** Include custom pairs in spacing tokens (default: true) */
  includeCustomPairs?: boolean;
}

/**
 * Resolved type configuration with all required fields
 */
export interface ResolvedTypeConfig {
  minFontSize: number;
  maxFontSize: number;
  minTypeScale: number;
  maxTypeScale: number;
  negativeSteps: number;
  positiveSteps: number;
  labelStyle: UtopiaLabelStyle;
}

/**
 * Resolved space configuration with all required fields
 */
export interface ResolvedSpaceConfig {
  minSize: number;
  maxSize: number;
  negativeSteps: number[];
  positiveSteps: number[];
  customSizes: string[];
}

/**
 * Fully resolved Utopia preset configuration with all required fields
 */
export interface ResolvedUtopiaConfig {
  minWidth: number;
  maxWidth: number;
  type: ResolvedTypeConfig;
  space: ResolvedSpaceConfig;
  relativeTo: UtopiaRelativeTo;
  includeOneUpPairs: boolean;
  includeCustomPairs: boolean;
}

/**
 * Default Utopia preset configuration
 */
export const defaultUtopiaConfig: ResolvedUtopiaConfig = {
  minWidth: 320,
  maxWidth: 1240,
  type: {
    minFontSize: 18,
    maxFontSize: 20,
    minTypeScale: 1.2,
    maxTypeScale: 1.25,
    negativeSteps: 2,
    positiveSteps: 5,
    labelStyle: 'tailwind',
  },
  space: {
    minSize: 18,
    maxSize: 20,
    negativeSteps: [0.75, 0.5, 0.25],
    positiveSteps: [1.5, 2, 3, 4, 6],
    customSizes: [],
  },
  relativeTo: 'viewport-width',
  includeOneUpPairs: true,
  includeCustomPairs: true,
};

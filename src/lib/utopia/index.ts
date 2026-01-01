/**
 * Utopia.fyi fluid type scale and spacing system
 * Ported from utopia-core by Trys Mudford
 * @see https://github.com/trys/utopia-core
 * @see https://utopia.fyi
 */

// Core calculation functions
export { calculateClamp, calculateClamps, checkWCAG } from './clamp';
export { calculateTypeScale } from './type-scale';
export { calculateSpaceScale } from './space-scale';

// Token generators for PandaCSS
export {
  generateSpacingTokens,
  generateFontSizeTokens,
  getSpaceScale,
  getTypeScale,
} from './tokens';

// Helper utilities
export {
  lerp,
  clamp,
  invlerp,
  range,
  roundValue,
  sortNumberAscending,
  getRelativeUnit,
} from './helpers';

// Types
export type {
  UtopiaRelativeTo,
  UtopiaLabelStyle,
  UtopiaTypeConfig,
  UtopiaStep,
  UtopiaSpaceConfig,
  UtopiaSize,
  UtopiaSpaceScale,
  UtopiaClampsConfig,
  UtopiaClampConfig,
  UtopiaClamp,
  UtopiaPresetConfig,
} from './types';

// Default configuration
export { defaultUtopiaConfig } from './types';

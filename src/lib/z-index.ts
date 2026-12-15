import { ZIndexConfig } from '@/types/z-index';

/**
 * Z-Index Configuration
 *
 * This allows consuming applications to customize default z-index values
 * for all overlay components in the library
 */

// Default z-index values
const DEFAULT_Z_INDEX: ZIndexConfig = {
  popover: 50,
  tooltip: 50,
  overlay: 50,
  dialog: 50,
  dropdown: 50,
  // Below the overlays, so menus, popovers and dialogs open over a sticky navbar, and
  // above the 10 and 20 that components and apps use within page content.
  navbar: 40,
};

// Global z-index configuration
let zIndexConfig: ZIndexConfig = { ...DEFAULT_Z_INDEX };

/**
 * Configure default z-index values for all overlay components
 *
 * @example
 * ```tsx
 * import { configureZIndex } from '@capitaltg/vero';
 *
 * // Set custom z-index values for your app
 * // Keep dropdown, popover and tooltip at or above dialog: they render after the
 * // dialog, so equal values put them on top when they open inside one.
 * configureZIndex({
 *   popover: 3000,
 *   tooltip: 3000,
 *   overlay: 3000,
 *   dialog: 3000,
 *   dropdown: 3000,
 *   navbar: 900,
 * });
 * ```
 */
export function configureZIndex(config: Partial<ZIndexConfig>): void {
  zIndexConfig = { ...zIndexConfig, ...config };
}

/**
 * Get the current z-index configuration
 */
export function getZIndexConfig(): ZIndexConfig {
  return { ...zIndexConfig };
}

/**
 * Reset z-index configuration to defaults
 */
export function resetZIndexConfig(): void {
  zIndexConfig = { ...DEFAULT_Z_INDEX };
}

/**
 * Get z-index value for a specific component type
 * Falls back to the configured default if no override is provided
 */
export function getZIndex(type: keyof ZIndexConfig, override?: number): number {
  return override ?? zIndexConfig[type];
}

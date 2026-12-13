import { HTMLAttributes } from 'react';

export interface MultiSelectOption {
  /** The value stored in the `value` array. The search matches this, not the label. */
  value: string;
  /** The text shown in the list and on the selected chip. */
  label: string;
}

// Pick form-related attributes from SelectHTMLAttributes that we want to support
type MultiSelectFormAttributes = Pick<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  'name' | 'required' | 'autoFocus'
>;

export interface MultiSelectProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'>,
    MultiSelectFormAttributes {
  /** The options to choose from, in order. */
  options: MultiSelectOption[];
  /** The selected options' values, in the order they were chosen. */
  value: string[];
  /**
   * Called with the new array of values when the user selects or deselects an option, or
   * removes a chip.
   */
  onChange: (value: string[]) => void;
  /** Text on the trigger when nothing is selected. Defaults to `Select items...`. */
  placeholder?: string;
  /** Placeholder for the search field in the list. Defaults to `Search items...`. */
  searchPlaceholder?: string;
  /** Text shown when the search matches no options. Defaults to `No items found`. */
  emptyMessage?: string;
  /** Classes for the trigger, merged after the defaults. */
  className?: string;
  /** Classes for the scrolling options list. */
  listClassName?: string;
  /** Additional class names for the popover content (e.g. to set min-width or width). */
  popoverClassName?: string;
  /**
   * Z-index value for the popover dropdown.
   * If not provided, uses the default z-index from the theme.
   */
  zIndex?: number;
  /**
   * Disables the multi-select. The trigger stays focusable and is marked `aria-disabled`,
   * so screen reader users can still find it, but it doesn't open. Defaults to `false`.
   */
  isDisabled?: boolean;
  /**
   * The field name for the selected values, submitted as a comma-separated string.
   */
  name?: string;
  /**
   * When enabled, blocks native form submission until there is a selection.
   * Show “(required)” in the label because the button role doesn't support `aria-required`.
   */
  required?: boolean;
  /**
   * Automatically focuses the multi-select when the page loads.
   */
  autoFocus?: boolean;
}

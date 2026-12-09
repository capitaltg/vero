import { ExcludeDates } from '@/lib/date-bounds';
import { DateDisplayFormat } from '@/lib/date-display';
import { ButtonHTMLAttributes } from 'react';

// Pick form-related attributes from SelectHTMLAttributes that we want to support
type DatePickerFormAttributes = Pick<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  'name' | 'required' | 'autoFocus'
>;

export interface DatePickerProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'disabled' | 'value'>,
    DatePickerFormAttributes {
  /** The selected date. Leave it unset for no selection. */
  value?: Date;
  /**
   * The earliest date a user can select, inclusive.
   * Days before this are disabled in the calendar. When `startMonth` is not
   * set, navigation is also limited to this date's month.
   */
  minDate?: Date;
  /**
   * The latest date a user can select, inclusive.
   * Days after this are disabled in the calendar. When `endMonth` is not
   * set, navigation is also limited to this date's month.
   */
  maxDate?: Date;
  /**
   * Days to exclude from selection inside the allowed window, as an explicit
   * list or a predicate. Excluded days are disabled in the calendar. Unlike
   * `minDate`/`maxDate` this does not affect which months can be navigated to.
   */
  excludeDates?: ExcludeDates;
  /**
   * The earliest month a user can navigate to.
   *
   * @deprecated Prefer `minDate`, which constrains selection as well as
   * navigation. `startMonth` works at month granularity and never blocked
   * selection: every day in the boundary month stays selectable, so it cannot
   * express a bound like "no earlier than the 15th". It stays supported for the
   * uncommon case of letting users browse a wider range than they can select,
   * where it takes precedence over the month derived from `minDate`.
   */
  startMonth?: Date;
  /**
   * The latest month a user can navigate to.
   *
   * @deprecated Prefer `maxDate`, which constrains selection as well as
   * navigation. `endMonth` works at month granularity and never blocked
   * selection: every day in the boundary month stays selectable, so it cannot
   * express a bound like "no later than the 15th". It stays supported for the
   * uncommon case of letting users browse a wider range than they can select,
   * where it takes precedence over the month derived from `maxDate`.
   */
  endMonth?: Date;
  /**
   * Called with the picked date, which closes the calendar. It's called with `undefined` when
   * the selected day is clicked again.
   */
  onChange: (date?: Date) => void;
  /** The text on the button when no date is selected. Defaults to `Pick a date`. */
  placeholder?: string;
  /**
   * How the picked date is shown on the button: a
   * [date-fns pattern](https://date-fns.org/docs/format), such as `'MM/dd/yyyy'`, or a function
   * that returns what to show. Defaults to `'LLLL d, y'`, such as "March 14, 2024". It doesn't
   * change the submitted value, which stays in `yyyy-MM-dd`.
   */
  displayFormat?: DateDisplayFormat;
  /** Classes for the trigger button, merged after the defaults. */
  className?: string;
  /**
   * The calendar popover's z-index. Defaults to the `popover` value from `configureZIndex`,
   * which starts at `50`.
   */
  zIndex?: number;
  /**
   * Disables the button. It stays focusable and is marked `aria-disabled`, but the calendar
   * doesn't open. Defaults to `false`.
   */
  isDisabled?: boolean;
  /**
   * The name for form submission. When set, a hidden input submits the date as
   * `yyyy-MM-dd`, or an empty string when none is selected.
   */
  name?: string;
  /**
   * Whether a date is required. The browser blocks the form until one is picked, showing its
   * message at the button and moving focus to it. Show that the field is required in its
   * label. A required picker is wrapped in a `div`.
   */
  required?: boolean;
  /**
   * Automatically focuses the date picker when the page loads.
   */
  autoFocus?: boolean;
}

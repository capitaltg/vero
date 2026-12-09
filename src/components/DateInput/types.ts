import { ExcludeDates } from '@/lib/date-bounds';
import { InputHTMLAttributes } from 'react';

/** The date formats DateInput can mask: two digits each for month and day, four for the year. */
export type DateInputFormat = 'MM/dd/yyyy' | 'dd/MM/yyyy' | 'dd.MM.yyyy' | 'yyyy-MM-dd';

/**
 * What the typed text is: `empty`; `incomplete`, still being typed; `invalid`, a complete
 * text that isn't a real date, such as `02/30/2024`; `unavailable`, a real date outside
 * `minDate`/`maxDate` or in `excludeDates`; or `valid`.
 */
export type DateInputStatus = 'empty' | 'incomplete' | 'invalid' | 'unavailable' | 'valid';

export interface DateInputChangeDetails {
  /** The text in the input, as shown. */
  text: string;
  /** What the text is, for choosing an error message. */
  status: DateInputStatus;
}

export interface DateInputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'value' | 'defaultValue' | 'onChange' | 'disabled' | 'type' | 'min' | 'max' | 'pattern'
  > {
  /** The date. Leave it unset for none. */
  value?: Date;
  /**
   * Called when the text changes. `date` is set only when the text is a complete, real date
   * that's allowed; otherwise it's `undefined` and `details.status` says why.
   */
  onChange: (date: Date | undefined, details: DateInputChangeDetails) => void;
  /**
   * The date's format, which sets the mask: `MM/dd/yyyy`, `dd/MM/yyyy`, `dd.MM.yyyy` or
   * `yyyy-MM-dd`. Show it to users in hint text, such as "For example: 03/14/2024".
   * Defaults to `MM/dd/yyyy`.
   */
  format?: DateInputFormat;
  /**
   * The earliest date allowed, inclusive. Earlier dates are disabled in the calendar, and
   * typing one gives the status `unavailable`.
   */
  minDate?: Date;
  /**
   * The latest date allowed, inclusive. Later dates are disabled in the calendar, and typing
   * one gives the status `unavailable`.
   */
  maxDate?: Date;
  /**
   * Days to exclude, as a list or a predicate. They're disabled in the calendar, and typing
   * one gives the status `unavailable`.
   */
  excludeDates?: ExcludeDates;
  /**
   * Disables the input and the calendar button. They stay focusable and are marked
   * `aria-disabled`, but typing and the calendar are blocked. Defaults to `false`.
   */
  isDisabled?: boolean;
  /**
   * The name for form submission. A hidden input submits the date as `yyyy-MM-dd`, or an
   * empty string when the text isn't a valid date.
   */
  name?: string;
  /**
   * Whether a date is required. It's set on the text input, so the browser checks it when the
   * form is submitted.
   */
  required?: boolean;
  /** Classes for the text input, merged after the defaults. */
  className?: string;
  /**
   * The calendar popover's z-index. Defaults to the `popover` value from `configureZIndex`,
   * which starts at `50`.
   */
  zIndex?: number;
}

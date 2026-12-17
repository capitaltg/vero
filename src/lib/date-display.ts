import { format } from 'date-fns';
import type { ReactNode } from 'react';

/**
 * How a picked date is shown on a date picker's button: a
 * [date-fns pattern](https://date-fns.org/docs/format), or a function that
 * returns what to show.
 */
export type DateDisplayFormat = string | ((date: Date) => ReactNode);

/** The default display pattern, such as "March 14, 2024". */
export const DEFAULT_DATE_DISPLAY_FORMAT = 'LLLL d, y';

/**
 * Formats `date` for display with a pattern or a formatter function. An empty pattern falls
 * back to the default; date-fns would otherwise throw on it.
 */
export const formatDisplayDate = (date: Date, displayFormat?: DateDisplayFormat): ReactNode =>
  typeof displayFormat === 'function'
    ? displayFormat(date)
    : format(date, displayFormat || DEFAULT_DATE_DISPLAY_FORMAT);

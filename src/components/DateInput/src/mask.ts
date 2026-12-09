import { endOfDay, format, isSameDay, isValid, parse, startOfDay } from 'date-fns';
import { ExcludeDates } from '@/lib/date-bounds';
import { DateInputFormat, DateInputStatus } from '../types';

interface Segment {
  /** The date-fns token for the segment: `MM`, `dd` or `yyyy`. */
  token: string;
  /** How many digits it holds. */
  length: number;
}

interface Mask {
  segments: Segment[];
  /** The character between segments, such as `/`. */
  separator: string;
}

/** Splits a format such as `MM/dd/yyyy` into its digit segments and separator. */
export const getMask = (dateFormat: DateInputFormat): Mask => {
  const separator = dateFormat.match(/[^a-zA-Z]/)?.[0] ?? '/';
  const segments = dateFormat.split(separator).map(token => ({ token, length: token.length }));
  return { segments, separator };
};

const isSeparator = (char: string) => /[/.\-\s]/.test(char);

/**
 * Formats raw typed text to the mask. Digits fill the segments in order, and a separator is
 * added before a segment once it has a digit, so deleting back over one doesn't get stuck
 * re-adding it. Other characters are dropped, except a separator typed at the end: it
 * closes the segment being typed, padding a part-typed month or day (`3/` becomes `03/`).
 */
export const applyMask = (raw: string, { segments, separator }: Mask): string => {
  const maxDigits = segments.reduce((sum, segment) => sum + segment.length, 0);
  const digits = raw.replace(/\D/g, '').slice(0, maxDigits);

  const parts: string[] = [];
  let rest = digits;
  for (const segment of segments) {
    if (!rest) break;
    parts.push(rest.slice(0, segment.length));
    rest = rest.slice(segment.length);
  }

  const last = parts.length - 1;
  const closesSegment = isSeparator(raw.slice(-1)) && last >= 0 && last < segments.length - 1;
  if (closesSegment && segments[last].token !== 'yyyy') {
    parts[last] = parts[last].padStart(segments[last].length, '0');
  }
  const isClosed = closesSegment && parts[last].length === segments[last].length;

  return parts.join(separator) + (isClosed ? separator : '');
};

/** The highest digit a two-digit month or day can start with: 1 for 12, 3 for 31. */
const maxFirstDigit: Partial<Record<string, number>> = { MM: 1, dd: 3 };

/**
 * Moves on from the segment being typed at the end once it's complete, closing it with a
 * separator: `12` becomes `12/`, and in `yyyy-MM-dd`, `2024` becomes `2024-`. A month or day
 * whose one digit can't start a two-digit value (a month of 2 to 9, a day of 4 to 9) is
 * complete too, and padded: `3` becomes `03/`. The format's last segment gets no separator.
 * Only for a character typed at the end: applied to pasted or edited text, it would read a
 * run of digits such as `20240230` as a wrong date.
 */
export const advanceSegment = (text: string, { segments, separator }: Mask): string => {
  const parts = text.split(separator);
  const last = parts.length - 1;
  if (last >= segments.length - 1) return text;
  const { token, length } = segments[last];
  const max = maxFirstDigit[token];
  if (max !== undefined && /^\d$/.test(parts[last]) && Number(parts[last]) > max) {
    parts[last] = `0${parts[last]}`;
  }
  return parts[last].length === length ? parts.join(separator) + separator : text;
};

/** Turns a date into the input's text. */
export const formatDate = (date: Date, dateFormat: DateInputFormat) => format(date, dateFormat);

/**
 * Reads a complete text in the format as a date, or returns `undefined`. Impossible dates,
 * such as `02/30/2024`, don't parse.
 */
export const parseDate = (text: string, dateFormat: DateInputFormat): Date | undefined => {
  if (text.length !== dateFormat.length) return undefined;
  const date = parse(text, dateFormat, new Date());
  return isValid(date) && format(date, dateFormat) === text ? date : undefined;
};

/**
 * Reads pasted text as a date, trying the field's own format with or without leading zeros
 * (`3/4/2024`), then ISO (`2024-03-04`). Returns `undefined` when neither matches, so the
 * paste goes through the mask as typed digits.
 */
export const parsePasted = (text: string, dateFormat: DateInputFormat): Date | undefined => {
  const trimmed = text.trim();
  const loose = dateFormat.replace('MM', 'M').replace('dd', 'd');
  for (const pattern of [dateFormat, loose, 'yyyy-MM-dd']) {
    const date = parse(trimmed, pattern, new Date());
    if (isValid(date) && date.getFullYear() >= 1000) return date;
  }
  return undefined;
};

/** Whether `date` is outside the bounds or excluded. */
export const isUnavailable = (
  date: Date,
  {
    minDate,
    maxDate,
    excludeDates,
  }: { minDate?: Date; maxDate?: Date; excludeDates?: ExcludeDates },
) => {
  if (minDate && date < startOfDay(minDate)) return true;
  if (maxDate && date > endOfDay(maxDate)) return true;
  if (typeof excludeDates === 'function') return excludeDates(date);
  return excludeDates?.some(excluded => isSameDay(excluded, date)) ?? false;
};

/** Works out the text's status and, when it's a usable date, the date. */
export const readText = (
  text: string,
  dateFormat: DateInputFormat,
  bounds: { minDate?: Date; maxDate?: Date; excludeDates?: ExcludeDates },
): { date?: Date; status: DateInputStatus } => {
  if (text === '') return { status: 'empty' };
  if (text.length < dateFormat.length) return { status: 'incomplete' };
  const date = parseDate(text, dateFormat);
  if (!date) return { status: 'invalid' };
  if (isUnavailable(date, bounds)) return { status: 'unavailable' };
  return { date, status: 'valid' };
};

/**
 * Where the caret goes after the text is reformatted: just after the same number of digits
 * it followed in the raw text, so editing in the middle doesn't send it to the end.
 */
export const caretAfterDigits = (formatted: string, digitsBefore: number) => {
  if (digitsBefore === 0) return 0;
  let seen = 0;
  for (let i = 0; i < formatted.length; i += 1) {
    if (/\d/.test(formatted[i])) seen += 1;
    if (seen === digitsBefore) {
      // Step over a separator that follows, so typing continues in the next segment.
      return isSeparator(formatted[i + 1] ?? '') ? i + 2 : i + 1;
    }
  }
  return formatted.length;
};

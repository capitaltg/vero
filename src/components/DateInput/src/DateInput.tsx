import { Button } from '@/components/Button';
import { Calendar } from '@/components/Calendar';
import { Input } from '@/components/Input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/Popover';
import { resolveDateBounds } from '@/lib/date-bounds';
import { warnExperimental } from '@/lib/experimental';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { format as formatWith, isSameDay } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import React, {
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { DateInputProps } from '../types';
import { applyMask, caretAfterDigits, formatDate, getMask, parsePasted, readText } from './mask';

const sameDate = (a?: Date, b?: Date) => (a && b ? isSameDay(a, b) : a === b);

/**
 * A text field for typing a date, with a button that opens a calendar to pick one instead.
 * The text is masked to `format` as it's typed. Label it with a `FormItem`, and show the
 * format in hint text.
 *
 * @experimental
 */
const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      value,
      onChange,
      format = 'MM/dd/yyyy',
      minDate,
      maxDate,
      excludeDates,
      isDisabled = false,
      name,
      required,
      className,
      zIndex,
      onPaste,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      ...props
    },
    ref,
  ) => {
    useEffect(() => {
      warnExperimental('DateInput');
    }, []);

    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const mask = useMemo(() => getMask(format), [format]);
    const bounds = { minDate, maxDate, excludeDates };
    const calendarBounds = resolveDateBounds(bounds);

    const [text, setText] = useState(() => (value ? formatDate(value, format) : ''));
    const [open, setOpen] = useState(false);
    const caretRef = useRef<number | null>(null);

    // Follow `value` when the app changes it, unless the text already shows that date (or,
    // for `undefined`, isn't a date yet: an app passing `onChange`'s `undefined` back while
    // the user is still typing mustn't wipe the text). Done during render, React's pattern
    // for adjusting state when a prop changes.
    const [trackedValue, setTrackedValue] = useState(value);
    const [trackedFormat, setTrackedFormat] = useState(format);
    if (!sameDate(value, trackedValue) || format !== trackedFormat) {
      setTrackedValue(value);
      setTrackedFormat(format);
      const shown = readText(text, trackedFormat, bounds).date;
      if (format !== trackedFormat || !sameDate(value, shown)) {
        setText(value ? formatDate(value, format) : '');
      }
    }

    const { date: shownDate } = readText(text, format, bounds);

    const update = (nextText: string) => {
      const { date, status } = readText(nextText, format, bounds);
      setText(nextText);
      onChange(date, { text: nextText, status });
    };

    // Put the caret back where it belongs after the mask reformats the text.
    useLayoutEffect(() => {
      const input = inputRef.current;
      if (caretRef.current === null || !input || document.activeElement !== input) return;
      input.setSelectionRange(caretRef.current, caretRef.current);
      caretRef.current = null;
    }, [text]);

    const handleChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
      const raw = evt.target.value;
      const caret = evt.target.selectionStart ?? raw.length;
      const masked = applyMask(raw, mask);
      caretRef.current =
        caret >= raw.length
          ? masked.length
          : caretAfterDigits(masked, raw.slice(0, caret).replace(/\D/g, '').length);
      update(masked);
    };

    // A pasted date in another common form, such as `3/4/2024` or `2024-03-04`, is converted
    // to the format. Anything else goes through the mask as typed digits.
    const handlePaste = (evt: React.ClipboardEvent<HTMLInputElement>) => {
      onPaste?.(evt);
      if (evt.defaultPrevented) return;
      const date = parsePasted(evt.clipboardData.getData('text'), format);
      if (!date) return;
      evt.preventDefault();
      const nextText = formatDate(date, format);
      caretRef.current = nextText.length;
      update(nextText);
    };

    const handleSelect = (date?: Date) => {
      // Clicking the selected day again would clear it; keep the date and just close.
      if (date) update(formatDate(date, format));
      setOpen(false);
    };

    // The calendar button's name: the field's label, then what the button does, so several
    // date inputs on a page can be told apart: "Start date, Change date, March 14, 2024".
    const buttonTextId = useId();
    const labelTextId = useId();
    const [labelIds, setLabelIds] = useState<string | undefined>(ariaLabelledBy);
    useEffect(() => {
      const fromLabels = Array.from(inputRef.current?.labels ?? [])
        .map(label => label.id)
        .filter(Boolean);
      setLabelIds([ariaLabelledBy, ...fromLabels].filter(Boolean).join(' ') || undefined);
    }, [ariaLabelledBy]);
    const buttonLabelledBy = [labelIds, ariaLabel ? labelTextId : null, buttonTextId]
      .filter(Boolean)
      .join(' ');

    return (
      <div className="vero-date-input relative" data-component="date-input">
        {name ? (
          <input
            name={name}
            type="hidden"
            value={shownDate ? formatWith(shownDate, 'yyyy-MM-dd') : ''}
          />
        ) : null}
        <Input
          ref={inputRef}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          autoComplete="off"
          className={cn('pr-12', className)}
          inputMode="numeric"
          isDisabled={isDisabled}
          maxLength={format.length}
          required={required}
          spellCheck={false}
          type="text"
          value={text}
          onChange={handleChange}
          onPaste={handlePaste}
          {...props}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              aria-labelledby={buttonLabelledBy}
              className="absolute right-1 top-1/2 h-8 w-10 -translate-y-1/2 px-0"
              isDisabled={isDisabled}
              size="sm"
              variant="ghost"
            >
              <CalendarIcon aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only" id={buttonTextId}>
                {shownDate ? `Change date, ${formatWith(shownDate, 'MMMM d, y')}` : 'Choose date'}
              </span>
              {ariaLabel ? (
                <span className="sr-only" id={labelTextId}>
                  {ariaLabel}
                </span>
              ) : null}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            aria-label="Choose date"
            className="w-auto px-0 py-0"
            zIndex={getZIndex('popover', zIndex)}
          >
            <Calendar
              autoFocus
              defaultMonth={shownDate}
              disabled={calendarBounds.disabled}
              endMonth={calendarBounds.endMonth}
              mode="single"
              selected={shownDate}
              startMonth={calendarBounds.startMonth}
              onSelect={handleSelect}
            />
          </PopoverContent>
        </Popover>
      </div>
    );
  },
);
DateInput.displayName = 'DateInput';

export { DateInput };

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
import React, { useEffect, useId, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { DateInputProps, DateInputStatus } from '../types';
import {
  advanceSegment,
  applyMask,
  caretAfterDigits,
  formatDate,
  getMask,
  parsePasted,
  readText,
} from './mask';

const sameDate = (a?: Date, b?: Date) => (a && b ? isSameDay(a, b) : a === b);

const digitsOf = (text: string) => text.replace(/\D/g, '');

/** What the browser says when a form is submitted with a date that isn't usable. */
const validityMessages: Partial<Record<DateInputStatus, string>> = {
  incomplete: 'Enter the full date.',
  invalid: 'Enter a real date.',
  unavailable: 'Enter an available date.',
};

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
      id: inputId,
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

    const { date: shownDate, status } = readText(text, format, bounds);

    // Let the browser's form validation block a date that's part-typed, impossible or not
    // allowed, as `required` blocks an empty one. A form with `noValidate` skips both.
    useEffect(() => {
      inputRef.current?.setCustomValidity(validityMessages[status] ?? '');
    }, [status]);

    const update = (nextText: string) => {
      if (nextText === text) return;
      const { date, status: nextStatus } = readText(nextText, format, bounds);
      setText(nextText);
      onChange(date, { text: nextText, status: nextStatus });
    };

    /**
     * Shows `nextText` with the caret at `caret`, then reports it. The input's value is set
     * here, in the event, so React has nothing to restore afterwards and the caret stays put,
     * even when the mask gives back the same text (a letter typed, say).
     */
    const show = (input: HTMLInputElement, nextText: string, caret: number) => {
      input.value = nextText;
      if (document.activeElement === input) input.setSelectionRange(caret, caret);
      update(nextText);
    };

    const handleChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
      const input = evt.target;
      let raw = input.value;
      let caret = input.selectionStart ?? raw.length;
      const { inputType } = evt.nativeEvent as InputEvent;

      // A whole date inserted at once, by autofill, drag and drop or dictation, is read as a
      // date, as a paste is, rather than as a run of digits.
      const inserted = raw.length - text.length;
      if (inserted > 1) {
        const date =
          parsePasted(raw, format) ?? parsePasted(raw.slice(caret - inserted, caret), format);
        if (date) {
          const nextText = formatDate(date, format);
          show(input, nextText, nextText.length);
          return;
        }
      }

      // Deleting only a separator would leave the same digits, and the mask would put the
      // separator straight back. Delete the digit beyond it instead.
      if (raw.length < text.length && digitsOf(raw) === digitsOf(text)) {
        const forward = inputType === 'deleteContentForward';
        const digitAt = forward
          ? raw.slice(caret).search(/\d/) + caret
          : raw.slice(0, caret).search(/\d(?=\D*$)/);
        if (digitAt >= (forward ? caret : 0)) {
          raw = raw.slice(0, digitAt) + raw.slice(digitAt + 1);
          if (!forward) caret = digitAt;
        }
      }

      let masked = applyMask(raw, mask);
      const atEnd = caret >= raw.length;

      // A month or day typed at the end that can only be one digit moves on: `3` gives `03/`.
      if (atEnd && inputType === 'insertText') masked = advanceSegment(masked, mask);

      // Backspace just after a month or day that was padded and closed (`03/` for a typed `3`)
      // would leave the `0` that was added. Take that too, so one Backspace undoes one digit.
      const isDeletion = raw.length < text.length;
      if (isDeletion && atEnd && text.endsWith(mask.separator) && /(^|\D)0$/.test(masked)) {
        masked = masked.slice(0, -1);
      }

      show(
        input,
        masked,
        atEnd ? masked.length : caretAfterDigits(masked, digitsOf(raw.slice(0, caret)).length),
      );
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
      show(evt.currentTarget, nextText, nextText.length);
    };

    const handleSelect = (date?: Date) => {
      // Clicking the selected day again would clear it; keep the date and just close.
      if (date) update(formatDate(date, format));
      setOpen(false);
    };

    // The calendar button's name: the field's label, then what the button does, so several
    // date inputs on a page can be told apart: "Start date Change date, March 14, 2024".
    // A label with an `id`, such as FormItem's, is referenced; the text of a label without
    // one, and an `aria-label`, are copied into a hidden span. Looked up again when the
    // input's `id` changes, since that changes which labels point at it.
    const buttonTextId = useId();
    const labelTextId = useId();
    const [labelling, setLabelling] = useState<{ ids?: string; text?: string }>({
      ids: ariaLabelledBy,
    });
    useEffect(() => {
      const labels = Array.from(inputRef.current?.labels ?? []);
      setLabelling({
        ids:
          [ariaLabelledBy, ...labels.map(label => label.id)].filter(Boolean).join(' ') || undefined,
        text:
          labels
            .filter(label => !label.id)
            .map(label => label.textContent?.trim())
            .filter(Boolean)
            .join(' ') || undefined,
      });
    }, [ariaLabelledBy, inputId]);
    const labelText = [ariaLabel, labelling.text].filter(Boolean).join(' ');
    const buttonLabelledBy = [labelling.ids, labelText ? labelTextId : null, buttonTextId]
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
          id={inputId}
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
              {labelText ? (
                <span className="sr-only" id={labelTextId}>
                  {labelText}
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

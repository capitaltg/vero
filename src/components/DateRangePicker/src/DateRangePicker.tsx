import { useComposedTriggerLabel } from '@/hooks';
import { resolveDateBounds } from '@/lib/date-bounds';
import { formatDisplayDate } from '@/lib/date-display';
import { FormValueInput } from '@/components/internal/FormValueInput';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import React, { useImperativeHandle, useRef, useState } from 'react';
import { rangeContainsModifiers } from 'react-day-picker';
import { Button } from '../../Button';
import { Calendar } from '../../Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../Popover';
import { DateRangePickerProps } from '../types';

/**
 * A button that opens a two-month calendar in a popover for picking a start and end date.
 * Limit the choices with `minDate`, `maxDate` and `excludeDates`. Set `name` to submit the
 * range with a form.
 */
const DateRangePicker = React.forwardRef<HTMLButtonElement, DateRangePickerProps>(
  (
    {
      value,
      onChange,
      placeholder = {
        from: 'Pick start date',
        to: 'Pick end date',
      },
      displayFormat,
      className,
      zIndex,
      isDisabled = false,
      startMonth,
      endMonth,
      minDate,
      maxDate,
      excludeDates,
      name,
      required,
      autoFocus,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    useImperativeHandle(ref, () => buttonRef.current as HTMLButtonElement);
    const resolvedZIndex = getZIndex('popover', zIndex);
    const bounds = resolveDateBounds({ minDate, maxDate, excludeDates, startMonth, endMonth });

    // Compose the trigger's accessible name from its associated label plus the displayed
    // range, so screen readers read back the selection. See useComposedTriggerLabel.
    const labelling = useComposedTriggerLabel(buttonRef, {
      id: props.id,
      'aria-label': props['aria-label'],
      'aria-labelledby': props['aria-labelledby'],
    });

    const handleDayClick = (day: Date) => {
      const { from, to } = value;

      // If no start date is selected, start a new date range
      if (!from) return onChange({ from: day, to: undefined });

      // If selecting a day before the current start date, start a new date range
      if (day < from) return onChange({ from: day, to: undefined });

      // If a complete date range exists, start a new date range
      if (from && to) return onChange({ from: day, to: undefined });

      // If start date is selected and selecting a day after it, complete the date
      // range -- unless the span would swallow an excluded day, in which case
      // start over from the clicked day, as react-day-picker's own
      // `excludeDisabled` does. Both ends are known to be selectable already, so
      // only `excludeDates` can match here; the bounds never can.
      if (day > from) {
        if (bounds.disabled && rangeContainsModifiers({ from, to: day }, bounds.disabled)) {
          return onChange({ from: day, to: undefined });
        }
        // The range is complete: close the calendar, which returns focus to the trigger, so
        // screen readers announce the new range from its text.
        onChange({ from, to: day });
        return setOpen(false);
      }

      // If selecting the start date, clear the date range
      if (day.getTime() === from.getTime()) return onChange({ from: undefined, to: undefined });
    };

    // Format date range for form submission (ISO date format, in local time)
    const formatDateRange = (range: { from?: Date; to?: Date }): string => {
      if (!range.from) return '';
      if (!range.to) return format(range.from, 'yyyy-MM-dd');
      return `${format(range.from, 'yyyy-MM-dd')},${format(range.to, 'yyyy-MM-dd')}`;
    };

    // The outer element carries the `vero-date-range-picker` class and is positioned so the
    // input the browser checks for `required` can sit over the button. `className`, `ref` and
    // `data-component` go on the button, as on DatePicker.
    return (
      <div className="vero-date-range-picker relative">
        <FormValueInput
          controlRef={buttonRef}
          name={name}
          required={required}
          validationMessage={value.to ? undefined : 'Choose an end date.'}
          value={formatDateRange(value)}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              ref={buttonRef}
              autoFocus={autoFocus}
              className={cn(
                'w-full justify-start px-3 text-left font-normal',
                !value.from && !value.to && 'text-muted-foreground',
                className,
              )}
              data-component="date-range-picker"
              isDisabled={isDisabled}
              variant="input"
              {...props}
              aria-labelledby={labelling['aria-labelledby']}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              <span id={labelling.valueId}>
                {(() => {
                  if (value.from) {
                    if (value.to) {
                      return (
                        <>
                          {formatDisplayDate(value.from, displayFormat)} –{' '}
                          {formatDisplayDate(value.to, displayFormat)}
                        </>
                      );
                    }
                    return formatDisplayDate(value.from, displayFormat);
                  }
                  return placeholder.from;
                })()}
              </span>
              {labelling.labelText ? (
                <span hidden id={labelling.labelTextId}>
                  {labelling.labelText}
                </span>
              ) : null}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            aria-label="Choose date range"
            className="w-auto px-0 py-0"
            zIndex={resolvedZIndex}
          >
            <Calendar
              autoFocus
              defaultMonth={value.from}
              disabled={bounds.disabled}
              endMonth={bounds.endMonth}
              mode="range"
              modifiers={{
                today: () => false, // Disable the "today" modifier
              }}
              numberOfMonths={2}
              selected={{
                from: value.from,
                to: value.to,
              }}
              showOutsideDays={false}
              startMonth={bounds.startMonth}
              onDayClick={handleDayClick}
              onSelect={() => {
                // Deliberately empty. react-day-picker runs its own range logic on
                // every click and reports the result here, but `handleDayClick`
                // above is the single source of truth for the range -- it restarts
                // on a completed range where react-day-picker would adjust an end.
                // Letting both write called `onChange` twice per click.
                //
                // The handler must still be *defined*: react-day-picker treats the
                // selection as uncontrolled when `onSelect` is absent, and the range
                // highlight would stop tracking `value`.
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    );
  },
);
DateRangePicker.displayName = 'DateRangePicker';

export { DateRangePicker };

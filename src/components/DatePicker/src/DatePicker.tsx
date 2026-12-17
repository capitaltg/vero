import { Button } from '@/components/Button';
import { Calendar } from '@/components/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/Popover';
import { useComposedTriggerLabel } from '@/hooks';
import { resolveDateBounds } from '@/lib/date-bounds';
import { formatDisplayDate } from '@/lib/date-display';
import { FormValueInput } from '@/components/internal/FormValueInput';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import React, { useImperativeHandle, useRef, useState } from 'react';
import { DatePickerProps } from '../types';

/**
 * A button that opens a calendar in a popover for picking one date. Limit the choices with
 * `minDate`, `maxDate` and `excludeDates`. Set `name` to submit the date with a form.
 */
const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      startMonth,
      endMonth,
      minDate,
      maxDate,
      excludeDates,
      onChange,
      placeholder = 'Pick a date',
      displayFormat,
      className,
      zIndex,
      isDisabled = false,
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
    // date, so screen readers read back the selection. See useComposedTriggerLabel.
    const labelling = useComposedTriggerLabel(buttonRef, {
      id: props.id,
      'aria-label': props['aria-label'],
      'aria-labelledby': props['aria-labelledby'],
    });

    const handleDateSelect = (date?: Date) => {
      onChange(date);
      setOpen(false);
    };

    // The outer element carries the `vero-date-picker` class, as on DateRangePicker and
    // DateInput. It's positioned so the input the browser checks for `required` can sit over
    // the button. `className`, `ref` and `data-component` stay on the button.
    return (
      <div className="vero-date-picker relative">
        <FormValueInput
          controlRef={buttonRef}
          name={name}
          required={required}
          value={value ? format(value, 'yyyy-MM-dd') : ''}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              ref={buttonRef}
              autoFocus={autoFocus}
              className={cn(
                'w-full justify-start px-3 text-left font-normal',
                !value && 'text-muted-foreground',
                className,
              )}
              data-component="date-picker"
              isDisabled={isDisabled}
              variant="input"
              {...props}
              aria-labelledby={labelling['aria-labelledby']}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              <span id={labelling.valueId}>
                {value ? formatDisplayDate(value, displayFormat) : placeholder}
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
            aria-label="Choose date"
            className="w-auto px-0 py-0"
            zIndex={resolvedZIndex}
          >
            <Calendar
              autoFocus
              disabled={bounds.disabled}
              endMonth={bounds.endMonth}
              mode="single"
              selected={value}
              startMonth={bounds.startMonth}
              onSelect={handleDateSelect}
            />
          </PopoverContent>
        </Popover>
      </div>
    );
  },
);
DatePicker.displayName = 'DatePicker';

export { DatePicker };

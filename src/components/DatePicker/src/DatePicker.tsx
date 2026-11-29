import { Button } from '@/components/Button';
import { Calendar } from '@/components/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/Popover';
import { resolveDateBounds } from '@/lib/date-bounds';
import { formatDisplayDate } from '@/lib/date-display';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import React, { useState } from 'react';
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
    const resolvedZIndex = getZIndex('popover', zIndex);
    const bounds = resolveDateBounds({ minDate, maxDate, excludeDates, startMonth, endMonth });

    const handleDateSelect = (date?: Date) => {
      onChange(date);
      setOpen(false);
    };

    return (
      <>
        {name || required ? (
          <input
            name={name}
            required={required}
            type="hidden"
            value={value ? format(value, 'yyyy-MM-dd') : ''}
          />
        ) : null}
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              ref={ref}
              aria-required={required}
              autoFocus={autoFocus}
              className={cn(
                'vero-date-picker',
                'w-full justify-start px-3 text-left font-normal',
                !value && 'text-muted-foreground',
                className,
              )}
              data-component="date-picker"
              isDisabled={isDisabled}
              variant="input"
              {...props}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {value ? formatDisplayDate(value, displayFormat) : <span>{placeholder}</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto px-0 py-0" zIndex={resolvedZIndex}>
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
      </>
    );
  },
);
DatePicker.displayName = 'DatePicker';

export { DatePicker };

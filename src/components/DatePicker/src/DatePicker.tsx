import { Button } from '@/components/Button';
import { Calendar } from '@/components/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/Popover';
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

    const handleDateSelect = (date?: Date) => {
      onChange(date);
      setOpen(false);
    };

    const picker = (
      <>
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
      </>
    );

    // A required picker is wrapped, so the input the browser checks can sit over the button.
    // Others keep the button as their only element, so layouts around them don't change.
    return required ? <div className="relative">{picker}</div> : picker;
  },
);
DatePicker.displayName = 'DatePicker';

export { DatePicker };

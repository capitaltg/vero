import { addDays, format, startOfToday } from 'date-fns';
import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { DateInput } from '../src/DateInput';
import type { DateInputStatus } from '../types';

const today = startOfToday();
const lastDay = addDays(today, 30);
const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

const messages: Partial<Record<DateInputStatus, string>> = {
  empty: 'Enter a delivery date',
  incomplete: 'Enter the full date, such as 03/14/2024',
  invalid: 'Enter a real date, such as 03/14/2024',
  unavailable: `Choose a weekday from ${format(today, 'MMMM d')} to ${format(lastDay, 'MMMM d')}`,
};

export const DateInputWithValidation = () => {
  const [date, setDate] = useState<Date | undefined>();
  const [status, setStatus] = useState<DateInputStatus>('empty');
  const [error, setError] = useState<string>();

  return (
    <form
      noValidate
      className="max-w-xs space-y-4"
      onSubmit={event => {
        event.preventDefault();
        setError(messages[status]);
      }}
    >
      <FormItem
        isRequired
        errorText={error}
        hintText="A weekday in the next 30 days. For example: 03/14/2024"
        label="Delivery date"
      >
        <DateInput
          required
          excludeDates={isWeekend}
          id="delivery-date"
          maxDate={lastDay}
          minDate={today}
          name="deliveryDate"
          value={date}
          // Check the date when the user leaves the field, not while they're typing. Moving to
          // the field's own calendar button isn't leaving it. An empty field is left for the
          // submit check.
          onBlur={event => {
            const field = event.currentTarget.closest('[data-component="date-input"]');
            if (field?.contains(event.relatedTarget)) return;
            setError(status === 'empty' ? undefined : messages[status]);
          }}
          onChange={(next, details) => {
            setDate(next);
            setStatus(details.status);
            if (details.status === 'valid') setError(undefined);
          }}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Continue
      </Button>
    </form>
  );
};

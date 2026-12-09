import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

export const DateRangePickerRequired = () => {
  const [value, setValue] = useState<DateRange>({});
  const [submitted, setSubmitted] = useState<string>();

  return (
    <form
      className="max-w-md space-y-4"
      onSubmit={event => {
        // The browser only gets here once both dates are picked.
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('trip')));
      }}
    >
      <FormItem label="Travel dates (required)">
        <DateRangePicker
          required
          id="travel-dates-required"
          name="trip"
          value={value}
          onChange={setValue}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Search
      </Button>
      <p className="text-sm text-muted-foreground">
        Submitted: {submitted ? `trip=${submitted}` : 'nothing yet'}
      </p>
    </form>
  );
};

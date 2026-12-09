import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { DatePicker } from '../src/DatePicker';

export const DatePickerRequired = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  const [submitted, setSubmitted] = useState<string>();

  return (
    <form
      className="max-w-xs space-y-4"
      onSubmit={event => {
        // The browser only gets here once a date is picked.
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('appointment')));
      }}
    >
      <FormItem label="Appointment date (required)">
        <DatePicker
          required
          id="appointment-date-required"
          name="appointment"
          value={value}
          onChange={setValue}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Book
      </Button>
      <p className="text-sm text-muted-foreground">
        Submitted: {submitted ? `appointment=${submitted}` : 'nothing yet'}
      </p>
    </form>
  );
};

import { format } from 'date-fns';
import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { DatePicker } from '../src/DatePicker';

export const DatePickerWithValidation = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  const [error, setError] = useState<string>();
  const [booked, setBooked] = useState<string>();

  return (
    <form
      noValidate
      className="max-w-xs space-y-4"
      onSubmit={event => {
        event.preventDefault();
        if (!value) {
          setError('Choose an appointment date');
          setBooked(undefined);
          return;
        }
        setBooked(format(value, 'yyyy-MM-dd'));
      }}
    >
      <FormItem isRequired errorText={error} label="Appointment date">
        <DatePicker
          required
          id="appointment-date-validation"
          name="appointment"
          value={value}
          onChange={date => {
            setValue(date);
            if (date) setError(undefined);
          }}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Book
      </Button>
      <p className="text-sm text-muted-foreground">Booked: {booked ?? 'nothing yet'}</p>
    </form>
  );
};

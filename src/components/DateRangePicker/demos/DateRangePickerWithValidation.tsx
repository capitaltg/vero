import { format } from 'date-fns';
import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

export const DateRangePickerWithValidation = () => {
  const [value, setValue] = useState<DateRange>({});
  const [error, setError] = useState<string>();
  const [searched, setSearched] = useState<string>();

  return (
    <form
      noValidate
      className="max-w-md space-y-4"
      onSubmit={event => {
        event.preventDefault();
        if (!value.from || !value.to) {
          setError(value.from ? 'Choose an end date' : 'Choose your travel dates');
          setSearched(undefined);
          return;
        }
        setSearched(`${format(value.from, 'yyyy-MM-dd')} to ${format(value.to, 'yyyy-MM-dd')}`);
      }}
    >
      <FormItem
        isRequired
        errorText={error}
        hintText="Pick a start date, then an end date"
        label="Travel dates"
      >
        <DateRangePicker
          required
          id="travel-dates-validation"
          name="trip"
          value={value}
          onChange={range => {
            setValue(range);
            if (range.from && range.to) setError(undefined);
          }}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Search
      </Button>
      <p className="text-sm text-muted-foreground">Searching: {searched ?? 'nothing yet'}</p>
    </form>
  );
};

import { useState } from 'react';
import { FormItem } from '../../FormItem';
import { DateInput } from '../src/DateInput';

export const DateInputDefault = () => {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <div className="max-w-xs space-y-4">
      <FormItem hintText="For example: 03/14/2024" label="Appointment date">
        <DateInput id="appointment-date" value={date} onChange={setDate} />
      </FormItem>
      <p className="text-sm text-muted-foreground">Date: {date ? date.toDateString() : 'none'}</p>
    </div>
  );
};

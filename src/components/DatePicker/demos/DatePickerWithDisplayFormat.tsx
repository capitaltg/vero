import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

export const DatePickerWithDisplayFormat = () => {
  const [numeric, setNumeric] = useState<Date | undefined>(new Date(2024, 2, 14));
  const [pattern, setPattern] = useState<Date | undefined>(new Date(2024, 2, 14));
  const [formatter, setFormatter] = useState<Date | undefined>(new Date(2024, 2, 14));
  return (
    <div className="space-y-4">
      {/* A numeric date-fns pattern */}
      <DatePicker displayFormat="MM/dd/yyyy" value={numeric} onChange={setNumeric} />
      {/* A date-fns pattern with the day of the week */}
      <DatePicker displayFormat="EEE, MMM d, yyyy" value={pattern} onChange={setPattern} />
      {/* A function, here using Intl for a German date */}
      <DatePicker
        displayFormat={date => date.toLocaleDateString('de-DE', { dateStyle: 'long' })}
        value={formatter}
        onChange={setFormatter}
      />
    </div>
  );
};

import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

const initialRange: DateRange = { from: new Date(2024, 2, 14), to: new Date(2024, 2, 21) };

export const DateRangePickerWithDisplayFormat = () => {
  const [numeric, setNumeric] = useState<DateRange>(initialRange);
  const [pattern, setPattern] = useState<DateRange>(initialRange);
  const [formatter, setFormatter] = useState<DateRange>(initialRange);
  return (
    <div className="space-y-4">
      {/* A numeric date-fns pattern */}
      <DateRangePicker displayFormat="MM/dd/yyyy" value={numeric} onChange={setNumeric} />
      {/* A date-fns pattern with the day of the week */}
      <DateRangePicker displayFormat="EEE, MMM d, yyyy" value={pattern} onChange={setPattern} />
      {/* A function, here using Intl for German dates */}
      <DateRangePicker
        displayFormat={date => date.toLocaleDateString('de-DE', { dateStyle: 'long' })}
        value={formatter}
        onChange={setFormatter}
      />
    </div>
  );
};

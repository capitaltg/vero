import { useState } from 'react';
import { FormItem } from '../../FormItem';
import { DateInput } from '../src/DateInput';

export const DateInputFormats = () => {
  const [dayMonthYear, setDayMonthYear] = useState<Date | undefined>(new Date(2024, 2, 14));
  const [withDots, setWithDots] = useState<Date | undefined>(new Date(2024, 2, 14));
  const [iso, setIso] = useState<Date | undefined>(new Date(2024, 2, 14));
  return (
    <div className="max-w-xs space-y-4">
      <FormItem hintText="For example: 14/03/2024" label="Day, month, year">
        <DateInput
          format="dd/MM/yyyy"
          id="format-dmy"
          value={dayMonthYear}
          onChange={setDayMonthYear}
        />
      </FormItem>
      <FormItem hintText="For example: 14.03.2024" label="With dots">
        <DateInput format="dd.MM.yyyy" id="format-dots" value={withDots} onChange={setWithDots} />
      </FormItem>
      <FormItem hintText="For example: 2024-03-14" label="ISO">
        <DateInput format="yyyy-MM-dd" id="format-iso" value={iso} onChange={setIso} />
      </FormItem>
    </div>
  );
};

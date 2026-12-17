import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { DateRangePicker } from '../src/DateRangePicker';

const range = { from: new Date(2024, 2, 14), to: new Date(2024, 2, 21) };
const noop = () => {};

/** The "What screen readers hear" table on the DateRangePicker docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with a range picked',
    name: 'Trip dates March 14, 2024 – March 21, 2024',
    example: (
      <FormItem label="Trip dates">
        <DateRangePicker id="trip" value={range} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, with only a start date picked',
    name: 'Trip dates March 14, 2024',
    example: (
      <FormItem label="Trip dates">
        <DateRangePicker id="trip" value={{ from: range.from }} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, with no dates picked',
    name: 'Trip dates Pick start date',
    example: (
      <FormItem label="Trip dates">
        <DateRangePicker id="trip" value={{}} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Trip dates March 14, 2024 – March 21, 2024',
    example: <DateRangePicker aria-label="Trip dates" value={range} onChange={noop} />,
  },
  {
    when: 'With no label (avoid)',
    name: 'March 14, 2024 – March 21, 2024',
    example: <DateRangePicker value={range} onChange={noop} />,
  },
];

import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { DatePicker } from '../src/DatePicker';

const date = new Date(2024, 2, 14);
const noop = () => {};

/** The "What screen readers hear" table on the DatePicker docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with a date picked',
    name: 'Start date March 14, 2024',
    example: (
      <FormItem label="Start date">
        <DatePicker id="start" value={date} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, with no date picked',
    name: 'Start date Pick a date',
    example: (
      <FormItem label="Start date">
        <DatePicker id="start" onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Start date March 14, 2024',
    example: <DatePicker aria-label="Start date" value={date} onChange={noop} />,
  },
  {
    when: 'With no label (avoid)',
    name: 'March 14, 2024',
    example: <DatePicker value={date} onChange={noop} />,
  },
];

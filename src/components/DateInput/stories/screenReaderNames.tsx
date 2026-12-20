import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { DateInput } from '../src/DateInput';

const date = new Date(2024, 2, 14);
const noop = () => {};

/**
 * The "What screen readers hear" table on the DateInput docs page, checked by its tests: the
 * text field, then the calendar button beside it.
 */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'Text field, in a FormItem with hint text, with a date entered',
    name: 'Start date',
    value: '03/14/2024',
    description: 'For example: 03/14/2024',
    control: 'input[type="text"]',
    example: (
      <FormItem hintText="For example: 03/14/2024" label="Start date">
        <DateInput id="start" value={date} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'Text field, in a FormItem with hint text, with no date entered',
    name: 'Start date',
    value: '',
    description: 'For example: 03/14/2024',
    control: 'input[type="text"]',
    example: (
      <FormItem hintText="For example: 03/14/2024" label="Start date">
        <DateInput id="start" onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'Text field, with an aria-label and no visible label',
    name: 'Start date',
    value: '03/14/2024',
    control: 'input[type="text"]',
    example: <DateInput aria-label="Start date" value={date} onChange={noop} />,
  },
  {
    when: 'Text field, with no label (avoid)',
    name: '',
    value: '03/14/2024',
    control: 'input[type="text"]',
    example: <DateInput value={date} onChange={noop} />,
  },
  {
    when: 'Calendar button, in a FormItem, with a date entered',
    name: 'Start date Change date, March 14, 2024',
    control: 'button',
    example: (
      <FormItem hintText="For example: 03/14/2024" label="Start date">
        <DateInput id="start" value={date} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'Calendar button, in a FormItem, with no date entered',
    name: 'Start date Choose date',
    control: 'button',
    example: (
      <FormItem hintText="For example: 03/14/2024" label="Start date">
        <DateInput id="start" onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'Calendar button, with an aria-label and no visible label',
    name: 'Start date Change date, March 14, 2024',
    control: 'button',
    example: <DateInput aria-label="Start date" value={date} onChange={noop} />,
  },
  {
    when: 'Calendar button, with no label (avoid)',
    name: 'Change date, March 14, 2024',
    control: 'button',
    example: <DateInput value={date} onChange={noop} />,
  },
];

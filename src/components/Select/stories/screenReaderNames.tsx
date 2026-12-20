import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { Select } from '../src/Select';

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
];
const noop = () => {};

/** The "What screen readers hear" table on the Select docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with an option chosen',
    name: 'Fruit',
    value: 'Apple',
    control: 'button',
    example: (
      <FormItem label="Fruit">
        <Select id="fruit" options={options} value="apple" onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, with nothing chosen',
    name: 'Fruit',
    value: 'Select a fruit',
    control: 'button',
    example: (
      <FormItem label="Fruit">
        <Select
          id="fruit"
          options={options}
          placeholder="Select a fruit"
          value=""
          onChange={noop}
        />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem with hint text',
    name: 'Fruit',
    value: 'Apple',
    description: 'Choose the one you eat most.',
    control: 'button',
    example: (
      <FormItem hintText="Choose the one you eat most." label="Fruit">
        <Select id="fruit" options={options} value="apple" onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Fruit',
    value: 'Apple',
    control: 'button',
    example: <Select aria-label="Fruit" options={options} value="apple" onChange={noop} />,
  },
  {
    when: 'With no label (avoid)',
    name: '',
    value: 'Apple',
    control: 'button',
    example: <Select options={options} value="apple" onChange={noop} />,
  },
];

import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { Combobox } from '../src/Combobox';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
];
const noop = () => {};

/** The "What screen readers hear" table on the Combobox docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with an option chosen',
    name: 'Framework React',
    example: (
      <FormItem label="Framework">
        <Combobox id="framework" options={options} value="react" onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, with nothing chosen',
    name: 'Framework Select an item...',
    example: (
      <FormItem label="Framework">
        <Combobox id="framework" options={options} value="" onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Framework React',
    example: <Combobox aria-label="Framework" options={options} value="react" onChange={noop} />,
  },
  {
    when: 'With no label (avoid)',
    name: 'React',
    example: <Combobox options={options} value="react" onChange={noop} />,
  },
];

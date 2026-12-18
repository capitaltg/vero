import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { Autocomplete } from '../src/Autocomplete';

type Option = { value: string; label: string };
const options: Option[] = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
];
const optionProps = {
  options,
  getOptionValue: (option: Option) => option.value,
  getOptionLabel: (option: Option) => option.label,
  onChange: () => {},
};

/** The "What screen readers hear" table on the Autocomplete docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with an option chosen',
    name: 'Framework React selected',
    example: (
      <FormItem label="Framework">
        <Autocomplete id="framework" value="react" {...optionProps} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, with nothing chosen',
    name: 'Framework Select an option...',
    example: (
      <FormItem label="Framework">
        <Autocomplete id="framework" value="" {...optionProps} />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Framework React selected',
    example: <Autocomplete aria-label="Framework" value="react" {...optionProps} />,
  },
  {
    when: 'With no label (avoid)',
    name: 'React selected',
    example: <Autocomplete value="react" {...optionProps} />,
  },
];

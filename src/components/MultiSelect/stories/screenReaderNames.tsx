import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { MultiSelect } from '../src/MultiSelect';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
];
const noop = () => {};

/** The "What screen readers hear" table on the MultiSelect docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with two options chosen',
    name: 'Topics React, Vue',
    example: (
      <FormItem label="Topics">
        <MultiSelect id="topics" options={options} value={['react', 'vue']} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, with nothing chosen',
    name: 'Topics Select items...',
    example: (
      <FormItem label="Topics">
        <MultiSelect id="topics" options={options} value={[]} onChange={noop} />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem, disabled',
    name: 'Topics React, Vue',
    example: (
      <FormItem label="Topics">
        <MultiSelect
          isDisabled
          id="topics"
          options={options}
          value={['react', 'vue']}
          onChange={noop}
        />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Topics React',
    example: (
      <MultiSelect aria-label="Topics" options={options} value={['react']} onChange={noop} />
    ),
  },
  {
    when: 'With no label (avoid)',
    name: 'React, Vue',
    example: <MultiSelect options={options} value={['react', 'vue']} onChange={noop} />,
  },
];

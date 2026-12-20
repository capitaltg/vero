import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { Input } from '../src/Input';

/** The "What screen readers hear" table on the Input docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with text entered',
    name: 'Email',
    value: 'jane@example.gov',
    control: 'input',
    example: (
      <FormItem label="Email">
        <Input readOnly id="email" value="jane@example.gov" />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem with hint text',
    name: 'Email',
    description: 'Use your work address.',
    control: 'input',
    example: (
      <FormItem hintText="Use your work address." label="Email">
        <Input id="email" />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem with hint and error text',
    name: 'Email',
    description: 'Use your work address. Enter an email address.',
    control: 'input',
    example: (
      <FormItem errorText="Enter an email address." hintText="Use your work address." label="Email">
        <Input id="email" />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem with isRequired',
    name: 'Email*',
    // jsdom adds a space before the asterisk.
    jsdomName: 'Email *',
    control: 'input',
    example: (
      <FormItem isRequired label="Email">
        <Input required id="email" />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Search',
    control: 'input',
    example: <Input aria-label="Search" type="search" />,
  },
  {
    when: 'With only a placeholder (avoid)',
    name: 'Email',
    // jsdom doesn't use the placeholder as a name.
    jsdomName: '',
    control: 'input',
    example: <Input placeholder="Email" />,
  },
  {
    when: 'With no label (avoid)',
    name: '',
    control: 'input',
    example: <Input />,
  },
];

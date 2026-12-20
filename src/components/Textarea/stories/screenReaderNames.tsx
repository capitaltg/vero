import { FormItem } from '@/components/FormItem';
import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { Textarea } from '../src/Textarea';

/** The "What screen readers hear" table on the Textarea docs page, checked by its tests. */
export const screenReaderNames: ScreenReaderNameCase[] = [
  {
    when: 'In a FormItem, with text entered',
    name: 'Comments',
    value: 'Great service.',
    control: 'textarea',
    example: (
      <FormItem label="Comments">
        <Textarea readOnly id="comments" value="Great service." />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem with hint text',
    name: 'Comments',
    description: 'Up to 500 characters.',
    control: 'textarea',
    example: (
      <FormItem hintText="Up to 500 characters." label="Comments">
        <Textarea id="comments" />
      </FormItem>
    ),
  },
  {
    when: 'In a FormItem with hint and error text',
    name: 'Comments',
    description: 'Up to 500 characters. Enter your comments.',
    control: 'textarea',
    example: (
      <FormItem errorText="Enter your comments." hintText="Up to 500 characters." label="Comments">
        <Textarea id="comments" />
      </FormItem>
    ),
  },
  {
    when: 'With an aria-label and no visible label',
    name: 'Comments',
    control: 'textarea',
    example: <Textarea aria-label="Comments" />,
  },
  {
    when: 'With only a placeholder (avoid)',
    name: 'Comments',
    // jsdom doesn't use the placeholder as a name.
    jsdomName: '',
    control: 'textarea',
    example: <Textarea placeholder="Comments" />,
  },
  {
    when: 'With no label (avoid)',
    name: '',
    control: 'textarea',
    example: <Textarea />,
  },
];

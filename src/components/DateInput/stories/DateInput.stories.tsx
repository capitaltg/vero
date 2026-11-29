import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/internal/preview-api';
import { toStoryDate } from '../../../lib/storybook';
import { FormItem } from '../../FormItem';
import { DateInputDefault } from '../demos/DateInputDefault';
import { DateInputDisabled } from '../demos/DateInputDisabled';
import { DateInputFormats } from '../demos/DateInputFormats';
import { DateInputWithValidation } from '../demos/DateInputWithValidation';
import sourceCodeDefault from '../demos/DateInputDefault.tsx?raw';
import sourceCodeDisabled from '../demos/DateInputDisabled.tsx?raw';
import sourceCodeFormats from '../demos/DateInputFormats.tsx?raw';
import sourceCodeWithValidation from '../demos/DateInputWithValidation.tsx?raw';
import { DateInput } from '../src/DateInput';
import type { DateInputProps } from '../types';

const meta = {
  title: 'Inputs & Forms/DateInput',
  component: DateInput,
  parameters: {
    docs: {
      description: {
        component:
          '⚠️ **Experimental** — exported for early feedback. The API may change, or the ' +
          'component may be removed, without a major version bump. It is tagged ' +
          '`@experimental`, and the first one to mount logs a one-time warning in ' +
          'development builds.\n\n' +
          'A text field for typing a date, with a button that opens a calendar to pick one ' +
          'instead. The text is masked to `format` as it is typed. Label it with a ' +
          '`FormItem`, and show the format in hint text.',
      },
    },
  },
  // The docs page is DateInput.mdx, so there's no autodocs page.
  tags: ['experimental'],
  args: {
    format: 'MM/dd/yyyy',
    isDisabled: false,
    required: false,
  },
  argTypes: {
    value: {
      control: 'date',
      table: {
        type: {
          summary: 'Date',
        },
      },
    },
    format: {
      control: 'select',
      options: ['MM/dd/yyyy', 'dd/MM/yyyy', 'dd.MM.yyyy', 'yyyy-MM-dd'],
      table: {
        defaultValue: {
          summary: 'MM/dd/yyyy',
        },
        type: {
          summary: 'MM/dd/yyyy | dd/MM/yyyy | dd.MM.yyyy | yyyy-MM-dd',
        },
      },
    },
    minDate: {
      control: 'date',
      table: {
        type: {
          summary: 'Date',
        },
      },
    },
    maxDate: {
      control: 'date',
      table: {
        type: {
          summary: 'Date',
        },
      },
    },
    excludeDates: {
      control: false,
      table: {
        type: {
          summary: 'Date[] | ((date: Date) => boolean)',
        },
      },
    },
    isDisabled: {
      control: 'boolean',
      table: {
        defaultValue: {
          summary: 'false',
        },
        type: {
          summary: 'boolean',
        },
      },
    },
    required: {
      control: 'boolean',
      table: {
        type: {
          summary: 'boolean',
        },
      },
    },
    name: {
      control: 'text',
      table: {
        type: {
          summary: 'string',
        },
      },
    },
    zIndex: {
      control: 'number',
      table: {
        type: {
          summary: 'number',
        },
      },
    },
    className: { control: false },
  },
} satisfies Meta<typeof DateInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const hints: Record<NonNullable<DateInputProps['format']>, string> = {
  'MM/dd/yyyy': 'For example: 03/14/2024',
  'dd/MM/yyyy': 'For example: 14/03/2024',
  'dd.MM.yyyy': 'For example: 14.03.2024',
  'yyyy-MM-dd': 'For example: 2024-03-14',
};

/**
 * Renders the Playground story. Typing or picking a date updates the `value` arg, and the
 * timestamps from `date` controls are turned back into `Date`s. Pass it as `render`:
 * `useArgs` throws when this is rendered as a component, `<PlaygroundRender />`.
 */
function PlaygroundRender(args: DateInputProps) {
  const [, updateArgs] = useArgs<DateInputProps>();
  const format = args.format ?? 'MM/dd/yyyy';
  return (
    <div className="max-w-xs">
      <FormItem hintText={hints[format]} label="Appointment date">
        <DateInput
          {...args}
          id="playground-date"
          maxDate={toStoryDate(args.maxDate)}
          minDate={toStoryDate(args.minDate)}
          value={toStoryDate(args.value)}
          onChange={value => updateArgs({ value })}
        />
      </FormItem>
    </div>
  );
}

/**
 * Use the controls to try each option. The docs page shows it under "Try it"; keep it the
 * first story, since the Examples section skips the first one.
 */
export const Playground: Story = {
  render: PlaygroundRender,
  args: {
    value: undefined,
    onChange: () => {},
  },
};

/**
 * Type a date, or use the calendar button to pick one. The text is masked as it's typed:
 * the slashes are added for you, and typing `3/` gives `03/`. The hint shows the format.
 */
export const Default: Story = {
  render: () => <DateInputDefault />,
  args: {
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault,
        language: 'tsx',
      },
    },
  },
};

/**
 * `minDate`, `maxDate` and `excludeDates` limit the dates in the calendar and mark a typed
 * date outside them `unavailable`. `onChange`'s `details.status` says what's wrong with the
 * text, so the error can say how to fix it. The date is checked when the user leaves the
 * field, and an empty field when the form is submitted.
 */
export const WithValidation: Story = {
  render: () => <DateInputWithValidation />,
  args: {
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithValidation,
        language: 'tsx',
      },
    },
  },
};

/**
 * `format` sets the order and separator. Each field shows its format in the hint. The three
 * fields share one date.
 */
export const Formats: Story = {
  render: () => <DateInputFormats />,
  args: {
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeFormats,
        language: 'tsx',
      },
    },
  },
};

/**
 * `isDisabled` blocks typing and the calendar. The field stays focusable, so screen reader
 * users can still find it; the hint says why it can't be changed.
 */
export const Disabled: Story = {
  render: () => <DateInputDisabled />,
  args: {
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeDisabled,
        language: 'tsx',
      },
    },
  },
};

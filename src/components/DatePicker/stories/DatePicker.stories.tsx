import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { useArgs } from 'storybook/internal/preview-api';
import { toStoryDate } from '../../../lib/storybook';
import { DateDisplayFormat, formatDisplayDate } from '../../../lib/date-display';
import { DatePicker } from '../src/DatePicker';
import { DatePickerAnnouncementDebug } from '../demos/DatePickerAnnouncementDebug';
import sourceCodeAnnouncementDebug from '../demos/DatePickerAnnouncementDebug.tsx?raw';
import type { DatePickerProps } from '../types';
import { DatePickerDefault } from '../demos/DatePickerDefault';
import { DatePickerWithValue } from '../demos/DatePickerWithValue';
import { DatePickerWithStartAndEndMonth } from '../demos/DatePickerWithStartAndEndMonth';
import { DatePickerCustomPlaceholder } from '../demos/DatePickerCustomPlaceholder';
import { DatePickerWithMinAndMaxDate } from '../demos/DatePickerWithMinAndMaxDate';
import { DatePickerWithExcludedDates } from '../demos/DatePickerWithExcludedDates';
import { DatePickerWithDisplayFormat } from '../demos/DatePickerWithDisplayFormat';
import sourceCodeDefault from '../demos/DatePickerDefault.tsx?raw';
import sourceCodeWithValue from '../demos/DatePickerWithValue.tsx?raw';
import sourceCodeWithStartAndEndMonth from '../demos/DatePickerWithStartAndEndMonth.tsx?raw';
import sourceCodeCustomPlaceholder from '../demos/DatePickerCustomPlaceholder.tsx?raw';
import sourceCodeWithMinAndMaxDate from '../demos/DatePickerWithMinAndMaxDate.tsx?raw';
import sourceCodeWithExcludedDates from '../demos/DatePickerWithExcludedDates.tsx?raw';
import sourceCodeWithDisplayFormat from '../demos/DatePickerWithDisplayFormat.tsx?raw';
import { DatePickerWithValidation } from '../demos/DatePickerWithValidation';
import sourceCodeWithValidation from '../demos/DatePickerWithValidation.tsx?raw';

const meta = {
  title: 'Data & Display/DatePicker',
  component: DatePicker,
  parameters: {},
  // The docs page is DatePicker.mdx, so there's no autodocs page.
  argTypes: {
    value: {
      control: 'date',
      table: {
        type: {
          summary: 'Date',
        },
      },
    },
    displayFormat: {
      control: 'text',
      table: {
        type: {
          summary: 'string | ((date: Date) => ReactNode)',
        },
        defaultValue: {
          summary: "'LLLL d, y'",
        },
      },
    },
    placeholder: {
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
    isDisabled: {
      control: 'boolean',
      table: {
        type: {
          summary: 'boolean',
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
    startMonth: {
      control: 'date',
      table: {
        category: 'Deprecated',
        type: {
          summary: 'Date',
        },
      },
    },
    endMonth: {
      control: 'date',
      table: {
        category: 'Deprecated',
        type: {
          summary: 'Date',
        },
      },
    },
    className: {
      type: 'string',
    },
    name: {
      control: 'text',
      type: { name: 'string', required: false },
      table: {
        type: {
          summary: 'string',
        },
      },
    },
    required: {
      control: 'boolean',
      type: { name: 'boolean', required: false },
      table: {
        type: {
          summary: 'boolean',
        },
      },
    },
    autoFocus: {
      control: 'boolean',
      type: { name: 'boolean', required: false },
      table: {
        type: {
          summary: 'boolean',
        },
      },
    },
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shows a date-fns error on the button instead of throwing, for patterns typed in a control. */
const safeDisplayFormat =
  (displayFormat?: DateDisplayFormat) =>
  (date: Date): ReactNode => {
    try {
      return formatDisplayDate(date, displayFormat);
    } catch (error) {
      return error instanceof Error ? error.message : String(error);
    }
  };

/**
 * Renders the Playground story. Picks in the calendar update the `value` arg, and the
 * timestamps from `date` controls are turned back into `Date`s. A pattern date-fns rejects,
 * such as one typed halfway, shows the error on the button instead of breaking the page.
 * Pass it as `render`:
 * `useArgs` throws when this is rendered as a component, `<PlaygroundRender />`.
 */
function PlaygroundRender(args: DatePickerProps) {
  const [, updateArgs] = useArgs<DatePickerProps>();
  return (
    <DatePicker
      {...args}
      displayFormat={safeDisplayFormat(args.displayFormat)}
      endMonth={toStoryDate(args.endMonth)}
      maxDate={toStoryDate(args.maxDate)}
      minDate={toStoryDate(args.minDate)}
      startMonth={toStoryDate(args.startMonth)}
      value={toStoryDate(args.value)}
      onChange={value => updateArgs({ value })}
    />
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
    placeholder: 'Pick a date',
  },
};

/**
 * The default state of the DatePicker component.
 * Shows the basic date picker with no pre-selected date.
 */
export const Default: Story = {
  render: args => <DatePickerDefault {...args} />,
  args: {
    value: undefined,
    onChange: () => {},
    placeholder: 'Pick a date',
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
 * DatePicker with a pre-selected date.
 * Demonstrates how the component appears with an initial date value.
 */
export const WithValue: Story = {
  render: () => <DatePickerWithValue />,
  args: {
    value: new Date('2024-03-15'),
    onChange: () => {},
    placeholder: 'Pick a date',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithValue,
        language: 'tsx',
      },
    },
  },
};

/**
 * **Deprecated -- prefer `minDate`/`maxDate`.**
 *
 * `startMonth`/`endMonth` limit which months the user can navigate to. They
 * work at month granularity and never blocked selection: every day within the
 * boundary months stays selectable, so they cannot express a bound like "no
 * earlier than the 15th". They remain honoured, and still take precedence over
 * the months derived from `minDate`/`maxDate`, for the uncommon case of letting
 * users browse a wider range than they can select.
 */
export const WithStartAndEndMonth: Story = {
  render: () => <DatePickerWithStartAndEndMonth />,
  args: {
    onChange: () => {},
    placeholder: 'Pick a date',
    startMonth: new Date(2020, 0),
    endMonth: new Date(2025, 11),
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithStartAndEndMonth,
        language: 'tsx',
      },
    },
  },
};

/**
 * DatePicker with custom placeholder text.
 * Shows how to customize the placeholder message when no date is selected.
 */
export const CustomPlaceholder: Story = {
  render: () => <DatePickerCustomPlaceholder />,
  args: {
    value: undefined,
    onChange: () => {},
    placeholder: 'Select your birthday',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeCustomPlaceholder,
        language: 'tsx',
      },
    },
  },
};

/**
 * Change how the picked date is shown on the button with `displayFormat`: a date-fns
 * pattern, or a function for anything a pattern can't do, such as another language.
 * The submitted value stays in `yyyy-MM-dd`.
 */
export const WithDisplayFormat: Story = {
  render: () => <DatePickerWithDisplayFormat />,
  args: {
    value: new Date(2024, 2, 14),
    onChange: () => {},
    displayFormat: 'MM/dd/yyyy',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithDisplayFormat,
        language: 'tsx',
      },
    },
  },
};

/**
 * DatePicker restricted to a specific range of days.
 * `minDate` and `maxDate` are inclusive: days outside the window are disabled
 * in the calendar and cannot be selected by mouse or keyboard. Navigation is
 * limited to the surrounding months unless `startMonth`/`endMonth` are set
 * explicitly.
 */
export const WithMinAndMaxDate: Story = {
  render: () => <DatePickerWithMinAndMaxDate />,
  args: {
    onChange: () => {},
    placeholder: 'Pick a date',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithMinAndMaxDate,
        language: 'tsx',
      },
    },
  },
};

/**
 * DatePicker with individual days excluded.
 * `excludeDates` disables days *inside* the allowed window -- blackout dates,
 * weekends, holidays -- as either an explicit list or a predicate. It does not
 * change which months can be navigated to, since exclusions are holes rather
 * than edges.
 */
export const WithExcludedDates: Story = {
  render: () => <DatePickerWithExcludedDates />,
  args: {
    onChange: () => {},
    placeholder: 'Pick a date',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithExcludedDates,
        language: 'tsx',
      },
    },
  },
};

/**
 * The form has `noValidate`, so the app checks for a date on submit and shows its own message
 * with FormItem's `errorText`, which sets `aria-invalid` and links the message to the button.
 * Picking a date clears it. Without `noValidate`, `required` would block the form with the
 * browser's own message instead.
 */
export const WithValidation: Story = {
  render: () => <DatePickerWithValidation />,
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
 * Debug harness (508). Focus the trigger to confirm its accessible name reads
 * back the field label + the selected date, and watch focus/live-region events
 * as you open the calendar and choose a day. The debug panels are aria-hidden
 * so a screen reader reads only the DatePicker.
 */
export const AnnouncementDebug: Story = {
  render: () => <DatePickerAnnouncementDebug />,
  args: {
    value: undefined,
    onChange: () => {},
  },
  tags: ['!autodocs'],
  parameters: {
    docs: {
      source: {
        code: sourceCodeAnnouncementDebug,
        language: 'tsx',
      },
    },
  },
};

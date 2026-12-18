import type { Meta, StoryObj } from '@storybook/react';
import type { ReactNode } from 'react';
import { useArgs } from 'storybook/internal/preview-api';
import { toStoryDate, toStoryDateString } from '../../../lib/storybook';
import { DateDisplayFormat, formatDisplayDate } from '../../../lib/date-display';
import { addWeeks } from 'date-fns';
import { DateRangePicker } from '../src/DateRangePicker';
import { DateRangePickerAnnouncementDebug } from '../demos/DateRangePickerAnnouncementDebug';
import sourceCodeAnnouncementDebug from '../demos/DateRangePickerAnnouncementDebug.tsx?raw';
import type { DateRange, DateRangePickerProps } from '../types';
import { DateRangePickerDefault } from '../demos/DateRangePickerDefault';
import { DateRangePickerWithValue } from '../demos/DateRangePickerWithValue';
import { DateRangePickerCustomPlaceholders } from '../demos/DateRangePickerCustomPlaceholders';
import { DateRangePickerWithMinAndMaxDate } from '../demos/DateRangePickerWithMinAndMaxDate';
import { DateRangePickerWithExcludedDates } from '../demos/DateRangePickerWithExcludedDates';
import { DateRangePickerWithDisplayFormat } from '../demos/DateRangePickerWithDisplayFormat';
import sourceCodeDefault from '../demos/DateRangePickerDefault.tsx?raw';
import sourceCodeWithValue from '../demos/DateRangePickerWithValue.tsx?raw';
import sourceCodeCustomPlaceholders from '../demos/DateRangePickerCustomPlaceholders.tsx?raw';
import sourceCodeWithMinAndMaxDate from '../demos/DateRangePickerWithMinAndMaxDate.tsx?raw';
import sourceCodeWithExcludedDates from '../demos/DateRangePickerWithExcludedDates.tsx?raw';
import { DateRangePickerWithValidation } from '../demos/DateRangePickerWithValidation';
import sourceCodeWithValidation from '../demos/DateRangePickerWithValidation.tsx?raw';
import sourceCodeWithDisplayFormat from '../demos/DateRangePickerWithDisplayFormat.tsx?raw';

const meta = {
  title: 'Data & Display/DateRangePicker',
  component: DateRangePicker,
  parameters: {},
  // The docs page is DateRangePicker.mdx, so there's no autodocs page.
  argTypes: {
    value: {
      // The Playground shows and reads the dates as `yyyy-MM-dd` strings; see PlaygroundRender.
      control: 'object',
      table: {
        type: {
          summary: 'DateRange',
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
      control: 'object',
      table: {
        type: {
          summary: '{ from?: string, to?: string }',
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
} satisfies Meta<typeof DateRangePicker>;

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
 * Renders the Playground story. The `value` control holds `yyyy-MM-dd` strings, such as
 * `{ "from": "2025-06-05", "to": "2025-06-12" }`: typed dates are read as local dates, and picks in
 * the calendar are written back in the same form. Timestamps from `date` controls are turned back
 * into `Date`s, and a half-typed or invalid date counts as unset. A pattern date-fns rejects shows
 * the error on the button instead of breaking the page.
 *
 * Pass it as `render`: `useArgs` throws when this is rendered as a component,
 * `<PlaygroundRender />`.
 */
function PlaygroundRender(args: DateRangePickerProps) {
  const [, updateArgs] = useArgs<DateRangePickerProps>();
  return (
    <DateRangePicker
      {...args}
      displayFormat={safeDisplayFormat(args.displayFormat)}
      endMonth={toStoryDate(args.endMonth)}
      maxDate={toStoryDate(args.maxDate)}
      minDate={toStoryDate(args.minDate)}
      startMonth={toStoryDate(args.startMonth)}
      value={{ from: toStoryDate(args.value?.from), to: toStoryDate(args.value?.to) }}
      onChange={({ from, to }) =>
        updateArgs({
          // The control holds strings, not the `Date`s the prop's type expects.
          value: {
            from: toStoryDateString(from),
            to: toStoryDateString(to),
          } as unknown as DateRange,
        })
      }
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
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date',
    },
  },
};

/**
 * The default state of the DateRangePicker component.
 * Shows the basic date range picker with no pre-selected dates.
 */
export const Default: Story = {
  render: args => <DateRangePickerDefault {...args} />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date',
    },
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
 * DateRangePicker with pre-selected date range.
 * Demonstrates how the component appears with initial start and end dates.
 */
export const WithValue: Story = {
  render: () => <DateRangePickerWithValue />,
  args: {
    value: {
      from: addWeeks(new Date(), -2), // 2 weeks before
      to: new Date(),
    },
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date',
    },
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
 * DateRangePicker with custom placeholder text.
 * Shows how to customize the placeholder messages for both start and end dates.
 */
export const CustomPlaceholders: Story = {
  render: () => <DateRangePickerCustomPlaceholders />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Check-in date',
      to: 'Check-out date',
    },
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeCustomPlaceholders,
        language: 'tsx',
      },
    },
  },
};

/**
 * Change how each end of the range is shown on the button with `displayFormat`: a date-fns
 * pattern, or a function for anything a pattern can't do, such as another language. The two
 * ends are joined with an en dash. The submitted value stays in `yyyy-MM-dd`.
 */
export const WithDisplayFormat: Story = {
  render: () => <DateRangePickerWithDisplayFormat />,
  args: {
    value: { from: new Date(2024, 2, 14), to: new Date(2024, 2, 21) },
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
 * DateRangePicker restricted to a specific range of days.
 * `minDate` and `maxDate` are inclusive: days outside the window are disabled
 * in the calendar, so neither end of the selected range can fall outside it.
 * Navigation is limited to the surrounding months unless `startMonth`/`endMonth`
 * are set explicitly.
 */
export const WithMinAndMaxDate: Story = {
  render: () => <DateRangePickerWithMinAndMaxDate />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date',
    },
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
 * DateRangePicker with individual days excluded.
 * `excludeDates` disables days *inside* the allowed window, so they cannot be
 * used as either end of a range. A range may also not span an excluded day:
 * picking an end date across one starts a new range from that day instead.
 */
export const WithExcludedDates: Story = {
  render: () => <DateRangePickerWithExcludedDates />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date',
    },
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
 * The form has `noValidate`, so the app checks both dates on submit and shows its own message
 * with FormItem's `errorText`: one for no range, and another for a start date with no end.
 * Completing the range clears it. Without `noValidate`, `required` would block the form with
 * the browser's own message instead.
 */
export const WithValidation: Story = {
  render: () => <DateRangePickerWithValidation />,
  args: {
    value: {},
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
 * back the field label + the selected range, and watch focus/live-region events
 * as you pick start and end dates. The debug panels are aria-hidden so a screen
 * reader reads only the DateRangePicker.
 */
export const AnnouncementDebug: Story = {
  render: () => <DateRangePickerAnnouncementDebug />,
  args: {
    value: {},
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

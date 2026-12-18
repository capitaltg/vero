import { FormItem } from '@/components/FormItem';
import { expectNoViolations } from '@/test/utils';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import type { DateRange } from '../types';
import { DateRangePicker } from './DateRangePicker';
import { describeScreenReaderNames } from '@/test/screenReaderNames';
import { screenReaderNames } from '../stories/screenReaderNames';

/** Returns the clickable button inside the day cell for an ISO date, if rendered. */
const dayButton = (iso: string) =>
  document.querySelector(`[data-day="${iso}"]`)?.querySelector('button') ?? null;

const setup = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

const openCalendar = async (user: ReturnType<typeof setup>) => {
  await user.click(screen.getByRole('button', { name: /start date/i }));
  expect(await screen.findAllByRole('grid')).not.toHaveLength(0);
};

const Harness = ({
  onChange,
  ...props
}: {
  minDate?: Date;
  maxDate?: Date;
  excludeDates?: Date[] | ((date: Date) => boolean);
  onChange?: (range: DateRange) => void;
}) => {
  const [value, setValue] = useState<DateRange>({});
  return (
    <DateRangePicker
      placeholder={{ from: 'Start date', to: 'End date' }}
      value={value}
      onChange={range => {
        setValue(range);
        onChange?.(range);
      }}
      {...props}
    />
  );
};

const LabeledFixture = () => {
  const [value, setValue] = useState<{ from?: Date; to?: Date }>({
    from: new Date(2026, 0, 1),
    to: new Date(2026, 0, 5),
  });
  return (
    <FormItem elementId="range" label="Trip dates">
      <DateRangePicker id="range" value={value} onChange={setValue} />
    </FormItem>
  );
};

describe('DateRangePicker', () => {
  // The calendar opens on the current month, so pin it to keep the fixtures below in view.
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date(2025, 5, 15));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('minDate / maxDate', () => {
    it('disables days outside the bounds and leaves the bounds themselves selectable', async () => {
      const user = setup();
      render(<Harness maxDate={new Date(2025, 5, 20)} minDate={new Date(2025, 5, 10)} />);
      await openCalendar(user);

      expect(dayButton('2025-06-09')).toBeDisabled();
      expect(dayButton('2025-06-10')).toBeEnabled();
      expect(dayButton('2025-06-20')).toBeEnabled();
      expect(dayButton('2025-06-21')).toBeDisabled();
    });

    it('cannot start a range on a disabled day', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(
        <Harness
          maxDate={new Date(2025, 5, 20)}
          minDate={new Date(2025, 5, 10)}
          onChange={onChange}
        />,
      );
      await openCalendar(user);

      await user.click(dayButton('2025-06-05')!);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('cannot complete a range on a day past maxDate', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(
        <Harness
          maxDate={new Date(2025, 5, 20)}
          minDate={new Date(2025, 5, 10)}
          onChange={onChange}
        />,
      );
      await openCalendar(user);

      await user.click(dayButton('2025-06-12')!);
      expect(onChange).toHaveBeenLastCalledWith({ from: new Date(2025, 5, 12), to: undefined });

      // The out-of-bounds day is inert, so the half-open range is left untouched.
      onChange.mockClear();
      await user.click(dayButton('2025-06-25')!);
      expect(onChange).not.toHaveBeenCalled();

      // An in-bounds day still completes the range.
      await user.click(dayButton('2025-06-18')!);
      expect(onChange).toHaveBeenLastCalledWith({
        from: new Date(2025, 5, 12),
        to: new Date(2025, 5, 18),
      });
    });

    it('disables nothing when neither bound is set', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);

      const disabled = screen
        .getAllByRole('grid')
        .flatMap(grid => [...grid.querySelectorAll('[data-disabled]')]);
      expect(disabled).toHaveLength(0);
    });
  });
  describe('form submission', () => {
    // The default test timezone is west of UTC, where local-midnight dates happen
    // to round-trip correctly through UTC. Pin an eastern zone so they do not.
    const originalTz = process.env.TZ;

    beforeEach(() => {
      process.env.TZ = 'Asia/Tokyo';
    });

    afterEach(() => {
      process.env.TZ = originalTz;
    });

    const hiddenInput = () =>
      document.querySelector<HTMLInputElement>('input[type="hidden"][name="stay"]');

    const renderWith = (value: DateRange) =>
      render(<DateRangePicker name="stay" value={value} onChange={() => {}} />);

    it('serializes both ends as the days the user picked, not their UTC equivalents', () => {
      // Local midnight in Tokyo is the previous day in UTC.
      renderWith({ from: new Date(2025, 5, 15), to: new Date(2025, 5, 20) });

      expect(hiddenInput()).toHaveValue('2025-06-15,2025-06-20');
    });

    it('serializes a half-open range as a single local date', () => {
      renderWith({ from: new Date(2025, 5, 15), to: undefined });

      expect(hiddenInput()).toHaveValue('2025-06-15');
    });

    it('serializes an empty string when there is no value', () => {
      renderWith({});

      expect(hiddenInput()).toHaveValue('');
    });
  });
  describe('displayFormat', () => {
    const range = { from: new Date(2025, 5, 5), to: new Date(2025, 5, 12) };

    it('joins both ends with an en dash in the default format', () => {
      render(<DateRangePicker value={range} onChange={() => {}} />);

      expect(screen.getByRole('button')).toHaveTextContent('June 5, 2025 – June 12, 2025');
    });

    it('formats each end with a date-fns pattern', () => {
      render(<DateRangePicker displayFormat="MM/dd/yyyy" value={range} onChange={() => {}} />);

      expect(screen.getByRole('button')).toHaveTextContent('06/05/2025 – 06/12/2025');
    });

    it('falls back to the default format for an empty pattern', () => {
      render(<DateRangePicker displayFormat="" value={range} onChange={() => {}} />);

      expect(screen.getByRole('button')).toHaveTextContent('June 5, 2025 – June 12, 2025');
    });

    it('formats each end with a function', () => {
      render(
        <DateRangePicker
          displayFormat={date => `Day ${date.getDate()}`}
          value={range}
          onChange={() => {}}
        />,
      );

      expect(screen.getByRole('button')).toHaveTextContent('Day 5 – Day 12');
    });

    it('formats a range with only a start date', () => {
      render(
        <DateRangePicker
          displayFormat="MM/dd/yyyy"
          value={{ from: range.from }}
          onChange={() => {}}
        />,
      );

      expect(screen.getByRole('button')).toHaveTextContent(/^06\/05\/2025$/);
    });

    it('does not change the submitted value', () => {
      render(
        <DateRangePicker
          displayFormat="MM/dd/yyyy"
          name="stay"
          value={range}
          onChange={() => {}}
        />,
      );

      expect(document.querySelector('input[name="stay"]')).toHaveValue('2025-06-05,2025-06-12');
    });
  });

  describe('selection handling', () => {
    it('calls onChange exactly once per click', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness onChange={onChange} />);
      await openCalendar(user);

      // Opening a range.
      await user.click(dayButton('2025-06-10')!);
      expect(onChange).toHaveBeenCalledTimes(1);

      // Completing it. react-day-picker runs its own range logic on every
      // click and reports it through onSelect; only handleDayClick may write.
      onChange.mockClear();
      await user.click(dayButton('2025-06-20')!);
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({
        from: new Date(2025, 5, 10),
        to: new Date(2025, 5, 20),
      });
    });

    it('restarts the range when a day before the start is clicked', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness onChange={onChange} />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-20')!);
      onChange.mockClear();

      // Vero restarts here. react-day-picker's addToRange would instead
      // complete the range backwards, as { from: 10th, to: 20th }.
      await user.click(dayButton('2025-06-10')!);
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({ from: new Date(2025, 5, 10), to: undefined });
    });

    it('restarts the range when a completed range is clicked', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness onChange={onChange} />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-10')!);
      await user.click(dayButton('2025-06-20')!);
      onChange.mockClear();

      // Completing the range closed the calendar, so reopen it.
      await user.click(screen.getByRole('button', { name: /June 10, 2025/ }));
      await screen.findAllByRole('grid');

      // Vero starts over. react-day-picker's addToRange would adjust an end.
      await user.click(dayButton('2025-06-15')!);
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({ from: new Date(2025, 5, 15), to: undefined });
    });
    it('stays controlled: the highlight follows `value`, not internal state', async () => {
      const user = setup();
      // A parent that refuses every change. If react-day-picker fell back to its
      // own uncontrolled selection -- which it does when `onSelect` is absent --
      // it would highlight the clicked day anyway.
      render(
        <DateRangePicker
          placeholder={{ from: 'Start date', to: 'End date' }}
          value={{}}
          onChange={() => {}}
        />,
      );
      await openCalendar(user);

      await user.click(dayButton('2025-06-10')!);

      expect(document.querySelector('[data-day="2025-06-10"]')).not.toHaveAttribute(
        'data-selected',
      );
      expect(screen.getByRole('button', { name: /start date/i })).toBeInTheDocument();
    });
  });
  describe('closing', () => {
    it('closes and returns focus to the trigger once the range is complete', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-10')!);
      await user.click(dayButton('2025-06-20')!);

      expect(screen.queryByRole('grid')).not.toBeInTheDocument();
      const trigger = screen.getByRole('button', { name: 'June 10, 2025 – June 20, 2025' });
      expect(trigger).toHaveFocus();
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes once the range is completed with the keyboard', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);

      // Focus starts on today, the 15th.
      await user.keyboard('{Enter}');
      await user.keyboard('{ArrowRight}{ArrowRight}{Enter}');

      expect(screen.queryByRole('grid')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'June 15, 2025 – June 17, 2025' })).toHaveFocus();
    });

    it('stays open after the first click', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-10')!);

      expect(screen.getAllByRole('grid')).not.toHaveLength(0);
    });

    it('stays open when the range restarts on an earlier day', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-20')!);
      await user.click(dayButton('2025-06-10')!);

      expect(screen.getAllByRole('grid')).not.toHaveLength(0);
    });

    it('stays open when a span over an excluded day restarts the range', async () => {
      const user = setup();
      render(<Harness excludeDates={[new Date(2025, 5, 15)]} />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-10')!);
      await user.click(dayButton('2025-06-20')!);

      expect(screen.getAllByRole('grid')).not.toHaveLength(0);
    });

    it('stays open when the start is clicked again to clear the range', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-10')!);
      await user.click(dayButton('2025-06-10')!);

      expect(screen.getAllByRole('grid')).not.toHaveLength(0);
    });
  });

  describe('excludeDates', () => {
    it('disables an excluded day so it cannot be an endpoint', async () => {
      const user = setup();
      render(<Harness excludeDates={[new Date(2025, 5, 15)]} />);
      await openCalendar(user);

      expect(dayButton('2025-06-15')).toBeDisabled();
      expect(dayButton('2025-06-14')).toBeEnabled();
    });

    it('restarts rather than completing a range that would span an excluded day', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness excludeDates={[new Date(2025, 5, 15)]} onChange={onChange} />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-10')!);
      expect(onChange).toHaveBeenLastCalledWith({ from: new Date(2025, 5, 10), to: undefined });

      // The 20th is selectable, but the span would swallow the excluded 15th.
      onChange.mockClear();
      await user.click(dayButton('2025-06-20')!);
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({ from: new Date(2025, 5, 20), to: undefined });
    });

    it('still completes a range that clears the excluded day', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness excludeDates={[new Date(2025, 5, 15)]} onChange={onChange} />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-16')!);
      onChange.mockClear();
      await user.click(dayButton('2025-06-20')!);

      expect(onChange).toHaveBeenCalledWith({
        from: new Date(2025, 5, 16),
        to: new Date(2025, 5, 20),
      });
    });

    // June 2025: the 12th is a Thursday, 13th Friday, 14th/15th the weekend, 18th a Wednesday.
    const weekends = (d: Date) => d.getDay() === 0 || d.getDay() === 6;

    it('completes a range that does not cross an excluded weekend', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness excludeDates={weekends} onChange={onChange} />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-12')!); // Thursday
      onChange.mockClear();
      await user.click(dayButton('2025-06-13')!); // Friday, nothing excluded in between

      expect(onChange).toHaveBeenCalledWith({
        from: new Date(2025, 5, 12),
        to: new Date(2025, 5, 13),
      });
    });

    it('restarts when the span would cross an excluded weekend', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness excludeDates={weekends} onChange={onChange} />);
      await openCalendar(user);

      await user.click(dayButton('2025-06-12')!); // Thursday
      onChange.mockClear();
      await user.click(dayButton('2025-06-18')!); // Wednesday, but the weekend is in between

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({ from: new Date(2025, 5, 18), to: undefined });
    });

    it('does not restrict spans when nothing is excluded', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(
        <Harness
          maxDate={new Date(2025, 5, 28)}
          minDate={new Date(2025, 5, 1)}
          onChange={onChange}
        />,
      );
      await openCalendar(user);

      await user.click(dayButton('2025-06-05')!);
      onChange.mockClear();
      await user.click(dayButton('2025-06-25')!);

      // The bounds matchers must never trip the span check.
      expect(onChange).toHaveBeenCalledWith({
        from: new Date(2025, 5, 5),
        to: new Date(2025, 5, 25),
      });
    });
  });

  describe('calendar dialog', () => {
    it('is named "Choose date range"', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);
      const dialog = screen.getByRole('dialog', { name: 'Choose date range' });
      expectNoViolations(await axe(dialog));
    });
  });

  describe('required', () => {
    const renderInForm = (value: DateRange) =>
      render(
        <form aria-label="Trip">
          <DateRangePicker required name="trip" value={value} onChange={() => {}} />
        </form>,
      );
    const form = () => screen.getByRole('form', { name: 'Trip' }) as HTMLFormElement;
    const valueInput = () => document.querySelector<HTMLInputElement>('input[name="trip"]')!;

    it('blocks the form with no range', () => {
      renderInForm({});
      expect(form().checkValidity()).toBe(false);
      expect(valueInput().validity.valueMissing).toBe(true);
    });

    it('blocks the form with only a start date, asking for the end', () => {
      renderInForm({ from: new Date(2025, 5, 15) });
      expect(form().checkValidity()).toBe(false);
      expect(valueInput().validationMessage).toBe('Choose an end date.');
    });

    it('lets a complete range through', () => {
      renderInForm({ from: new Date(2025, 5, 15), to: new Date(2025, 5, 20) });
      expect(form().checkValidity()).toBe(true);
      expect(new FormData(form()).get('trip')).toBe('2025-06-15,2025-06-20');
    });

    it('checks an input hidden from screen readers, and moves focus to the button', () => {
      renderInForm({});
      expect(valueInput()).toHaveAttribute('aria-hidden', 'true');
      expect(valueInput()).toHaveAttribute('tabindex', '-1');
      valueInput().focus();
      expect(screen.getByRole('button', { name: /pick start date/i })).toHaveFocus();
    });

    it('submits a half-open range as one date when not required', () => {
      render(
        <DateRangePicker name="trip" value={{ from: new Date(2025, 5, 15) }} onChange={() => {}} />,
      );
      expect(valueInput()).toHaveAttribute('type', 'hidden');
      expect(valueInput()).toHaveValue('2025-06-15');
    });
  });

  describe('markup', () => {
    it('puts vero-date-range-picker on its outer element, and className and ref on the button', () => {
      const ref = { current: null as HTMLButtonElement | null };
      const { container } = render(
        <DateRangePicker ref={ref} className="w-64" value={{}} onChange={() => {}} />,
      );
      const button = screen.getByRole('button', { name: /pick start date/i });
      expect(container.firstElementChild).toHaveClass('vero-date-range-picker');
      expect(container.firstElementChild).not.toHaveClass('w-64');
      expect(button).toHaveClass('w-64');
      expect(button).toHaveAttribute('data-component', 'date-range-picker');
      expect(ref.current).toBe(button);
    });
  });

  describe('Accessibility', () => {
    it('has no violations with a selected range', async () => {
      const { container } = render(<LabeledFixture />);
      expectNoViolations(await axe(container));
    });
  });

  // When wrapped in a labeled FormItem, the trigger's associated <label for> would
  // otherwise override its text content as the accessible name, so the selected range
  // would never be read back. The trigger composes label + value via aria-labelledby.
  describe('Accessible name', () => {
    it('reads back both the field label and the selected range', () => {
      render(<LabeledFixture />);
      const trigger = screen.getByRole('button', { name: /Trip dates/ });
      expect(trigger).toBe(screen.getByRole('button', { name: /January 1, 2026/ }));
      expect(trigger).toHaveAccessibleName(/January 5, 2026/);
    });

    it('falls back to the value when there is no associated label', () => {
      render(
        <DateRangePicker
          value={{ from: new Date(2026, 0, 1), to: new Date(2026, 0, 5) }}
          onChange={() => {}}
        />,
      );
      expect(screen.getByRole('button', { name: /January 1, 2026/ })).not.toBeNull();
    });

    it('reads the range once when aria-labelledby also points at the trigger', () => {
      render(
        <>
          <label htmlFor="trip" id="trip-label">
            Trip dates
          </label>
          <DateRangePicker
            aria-labelledby="trip-label trip"
            id="trip"
            value={{ from: new Date(2026, 0, 1), to: new Date(2026, 0, 5) }}
            onChange={() => {}}
          />
        </>,
      );
      expect(screen.getByRole('button')).toHaveAccessibleName(
        'Trip dates January 1, 2026 – January 5, 2026',
      );
    });

    it('reads an aria-label and then the range', () => {
      render(
        <DateRangePicker
          aria-label="Trip dates"
          value={{ from: new Date(2026, 0, 1), to: new Date(2026, 0, 5) }}
          onChange={() => {}}
        />,
      );
      expect(screen.getByRole('button')).toHaveAccessibleName(
        'Trip dates January 1, 2026 – January 5, 2026',
      );
    });
  });

  describeScreenReaderNames(screenReaderNames);
});

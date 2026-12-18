import { FormItem } from '@/components/FormItem';
import { expectNoViolations } from '@/test/utils';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { DatePicker } from './DatePicker';
import { describeScreenReaderNames } from '@/test/screenReaderNames';
import { screenReaderNames } from '../stories/screenReaderNames';

/** Returns the clickable button inside the day cell for an ISO date, if rendered. */
const dayButton = (iso: string) =>
  document.querySelector(`[data-day="${iso}"]`)?.querySelector('button') ?? null;

const navButton = (name: RegExp) => screen.getByRole('button', { name });

/** Vero's nav buttons signal their state with aria-disabled, and omit it when enabled. */
const expectNavDisabled = (name: RegExp, disabled: boolean) =>
  disabled
    ? expect(navButton(name)).toHaveAttribute('aria-disabled', 'true')
    : expect(navButton(name)).not.toHaveAttribute('aria-disabled');

const setup = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

const openCalendar = async (user: ReturnType<typeof setup>) => {
  await user.click(screen.getByRole('button', { name: /pick a date/i }));
  expect(await screen.findByRole('grid')).toBeInTheDocument();
};

const Harness = (props: {
  minDate?: Date;
  maxDate?: Date;
  excludeDates?: Date[] | ((date: Date) => boolean);
  startMonth?: Date;
  endMonth?: Date;
}) => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  return <DatePicker placeholder="Pick a date" value={value} onChange={setValue} {...props} />;
};

const LabeledFixture = () => {
  const [value, setValue] = useState<Date | undefined>(new Date(2026, 0, 15));
  return (
    <FormItem elementId="start" label="Start date">
      <DatePicker id="start" value={value} onChange={setValue} />
    </FormItem>
  );
};

describe('DatePicker', () => {
  // The calendar opens on the current month, so pin it to keep the fixtures below in view.
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date(2025, 5, 15));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('displayFormat', () => {
    const value = new Date(2025, 5, 5);

    it('shows the date with the month name and an unpadded day by default', () => {
      render(<DatePicker value={value} onChange={() => {}} />);

      expect(screen.getByRole('button')).toHaveTextContent('June 5, 2025');
    });

    it('formats the date with a date-fns pattern', () => {
      render(<DatePicker displayFormat="MM/dd/yyyy" value={value} onChange={() => {}} />);

      expect(screen.getByRole('button')).toHaveTextContent('06/05/2025');
    });

    it('falls back to the default format for an empty pattern', () => {
      render(<DatePicker displayFormat="" value={value} onChange={() => {}} />);

      expect(screen.getByRole('button')).toHaveTextContent('June 5, 2025');
    });

    it('formats the date with a function', () => {
      render(
        <DatePicker
          displayFormat={date => `Day ${date.getDate()}`}
          value={value}
          onChange={() => {}}
        />,
      );

      expect(screen.getByRole('button')).toHaveTextContent('Day 5');
    });

    it('shows the placeholder when there is no value', () => {
      render(<DatePicker displayFormat="MM/dd/yyyy" value={undefined} onChange={() => {}} />);

      expect(screen.getByRole('button')).toHaveTextContent('Pick a date');
    });

    it('does not change the submitted value', () => {
      render(
        <DatePicker displayFormat="MM/dd/yyyy" name="when" value={value} onChange={() => {}} />,
      );

      expect(document.querySelector('input[name="when"]')).toHaveValue('2025-06-05');
    });
  });

  describe('minDate / maxDate', () => {
    it('disables days before minDate and leaves minDate itself selectable', async () => {
      const user = setup();
      render(<Harness minDate={new Date(2025, 5, 10)} />);
      await openCalendar(user);

      expect(dayButton('2025-06-09')).toBeDisabled();
      expect(dayButton('2025-06-10')).toBeEnabled();
    });

    it('disables days after maxDate and leaves maxDate itself selectable', async () => {
      const user = setup();
      render(<Harness maxDate={new Date(2025, 5, 20)} minDate={new Date(2025, 5, 10)} />);
      await openCalendar(user);

      expect(dayButton('2025-06-20')).toBeEnabled();
      expect(dayButton('2025-06-21')).toBeDisabled();
    });

    it('does not fire onChange when a disabled day is clicked', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(
        <DatePicker
          maxDate={new Date(2025, 5, 20)}
          minDate={new Date(2025, 5, 10)}
          placeholder="Pick a date"
          value={undefined}
          onChange={onChange}
        />,
      );
      await openCalendar(user);

      await user.click(dayButton('2025-06-05')!);
      expect(onChange).not.toHaveBeenCalled();

      await user.click(dayButton('2025-06-15')!);
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('ignores the time of day on the bounds', async () => {
      const user = setup();
      // A minDate late in the day should still allow that whole calendar day.
      render(<Harness minDate={new Date(2025, 5, 10, 23, 59)} />);
      await openCalendar(user);

      expect(dayButton('2025-06-10')).toBeEnabled();
    });

    it('limits navigation to the bounding months', async () => {
      const user = setup();
      render(<Harness maxDate={new Date(2025, 5, 20)} minDate={new Date(2025, 5, 10)} />);
      await openCalendar(user);

      expectNavDisabled(/previous/i, true);
      expectNavDisabled(/next/i, true);
    });

    // startMonth is deprecated in favour of minDate, but still honoured: it is the
    // only way to browse a wider range than can be selected.
    it('lets a deprecated startMonth widen navigation without widening selection', async () => {
      const user = setup();
      render(<Harness minDate={new Date(2025, 5, 10)} startMonth={new Date(2025, 0)} />);
      await openCalendar(user);

      // Navigation is no longer pinned to June...
      expectNavDisabled(/previous/i, false);
      // ...but the day-level bound still holds.
      expect(dayButton('2025-06-09')).toBeDisabled();
    });

    it('disables nothing when neither bound is set', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);

      expect(screen.getByRole('grid').querySelectorAll('[data-disabled]')).toHaveLength(0);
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
      document.querySelector<HTMLInputElement>('input[type="hidden"][name="appointment"]');

    it('serializes the date the user picked, not its UTC equivalent', () => {
      // Local midnight in Tokyo is the previous day in UTC.
      const value = new Date(2025, 5, 15);
      render(<DatePicker name="appointment" value={value} onChange={() => {}} />);

      expect(hiddenInput()).toHaveValue('2025-06-15');
    });

    it('serializes the same day the trigger displays', () => {
      const value = new Date(2025, 5, 15);
      render(<DatePicker name="appointment" value={value} onChange={() => {}} />);

      expect(screen.getByRole('button', { name: /June 15, 2025/i })).toBeInTheDocument();
      expect(hiddenInput()).toHaveValue('2025-06-15');
    });

    it('serializes an empty string when there is no value', () => {
      render(<DatePicker name="appointment" value={undefined} onChange={() => {}} />);

      expect(hiddenInput()).toHaveValue('');
    });
  });
  describe('excludeDates', () => {
    it('disables a listed day while leaving its neighbours selectable', async () => {
      const user = setup();
      // Deliberately a distinct object from the one the grid builds: react-day-picker
      // compares a Date[] matcher by reference, so this would silently not match if
      // the list were handed over as a single matcher.
      render(<Harness excludeDates={[new Date(2025, 5, 15)]} />);
      await openCalendar(user);

      expect(dayButton('2025-06-15')).toBeDisabled();
      expect(dayButton('2025-06-14')).toBeEnabled();
      expect(dayButton('2025-06-16')).toBeEnabled();
    });

    it('ignores the time of day on a listed date', async () => {
      const user = setup();
      render(<Harness excludeDates={[new Date(2025, 5, 15, 16, 30)]} />);
      await openCalendar(user);

      expect(dayButton('2025-06-15')).toBeDisabled();
    });

    it('accepts a predicate, disabling every matching day', async () => {
      const user = setup();
      // Weekends.
      render(<Harness excludeDates={d => d.getDay() === 0 || d.getDay() === 6} />);
      await openCalendar(user);

      expect(dayButton('2025-06-14')).toBeDisabled(); // Saturday
      expect(dayButton('2025-06-15')).toBeDisabled(); // Sunday
      expect(dayButton('2025-06-16')).toBeEnabled(); // Monday
    });

    it('does not fire onChange when an excluded day is clicked', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(
        <DatePicker
          excludeDates={[new Date(2025, 5, 15)]}
          placeholder="Pick a date"
          value={undefined}
          onChange={onChange}
        />,
      );
      await openCalendar(user);

      await user.click(dayButton('2025-06-15')!);
      expect(onChange).not.toHaveBeenCalled();

      await user.click(dayButton('2025-06-16')!);
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('combines with minDate and maxDate', async () => {
      const user = setup();
      render(
        <Harness
          excludeDates={[new Date(2025, 5, 15)]}
          maxDate={new Date(2025, 5, 20)}
          minDate={new Date(2025, 5, 10)}
        />,
      );
      await openCalendar(user);

      expect(dayButton('2025-06-09')).toBeDisabled(); // outside the window
      expect(dayButton('2025-06-15')).toBeDisabled(); // excluded inside it
      expect(dayButton('2025-06-16')).toBeEnabled();
    });

    it('leaves navigation alone, unlike the bounds', async () => {
      const user = setup();
      render(<Harness excludeDates={[new Date(2025, 5, 15)]} />);
      await openCalendar(user);

      expectNavDisabled(/previous/i, false);
      expectNavDisabled(/next/i, false);
    });
  });

  describe('calendar dialog', () => {
    it('is named "Choose date"', async () => {
      const user = setup();
      render(<Harness />);
      await openCalendar(user);
      const dialog = screen.getByRole('dialog', { name: 'Choose date' });
      expectNoViolations(await axe(dialog));
    });
  });

  describe('required', () => {
    const renderInForm = (value?: Date) =>
      render(
        <form aria-label="Booking">
          <DatePicker required name="appointment" value={value} onChange={() => {}} />
        </form>,
      );
    const form = () => screen.getByRole('form', { name: 'Booking' }) as HTMLFormElement;
    const valueInput = () => document.querySelector<HTMLInputElement>('input[name="appointment"]')!;

    it('blocks the form until a date is picked', () => {
      const { rerender } = renderInForm();
      expect(form().checkValidity()).toBe(false);

      rerender(
        <form aria-label="Booking">
          <DatePicker
            required
            name="appointment"
            value={new Date(2025, 5, 15)}
            onChange={() => {}}
          />
        </form>,
      );
      expect(form().checkValidity()).toBe(true);
      expect(new FormData(form()).get('appointment')).toBe('2025-06-15');
    });

    it('checks an input hidden from screen readers and the tab order', () => {
      renderInForm();
      expect(valueInput()).not.toHaveAttribute('type', 'hidden');
      expect(valueInput()).toHaveAttribute('aria-hidden', 'true');
      expect(valueInput()).toHaveAttribute('tabindex', '-1');
    });

    it('moves focus to the button when the browser focuses the input', () => {
      renderInForm();
      valueInput().focus();
      expect(screen.getByRole('button', { name: /pick a date/i })).toHaveFocus();
    });

    it("doesn't put aria-required on the button", () => {
      renderInForm();
      expect(screen.getByRole('button', { name: /pick a date/i })).not.toHaveAttribute(
        'aria-required',
      );
    });

    it('keeps a plain hidden input when not required', () => {
      render(<DatePicker name="appointment" value={undefined} onChange={() => {}} />);
      expect(valueInput()).toHaveAttribute('type', 'hidden');
    });

    it('forwards its ref to the button', () => {
      const ref = { current: null as HTMLButtonElement | null };
      render(<DatePicker ref={ref} required value={undefined} onChange={() => {}} />);
      expect(ref.current).toBe(screen.getByRole('button', { name: /pick a date/i }));
    });
  });

  describe('markup', () => {
    it('puts vero-date-picker on its outer element, and className and ref on the button', () => {
      const ref = { current: null as HTMLButtonElement | null };
      const { container } = render(
        <DatePicker ref={ref} className="w-48" value={undefined} onChange={() => {}} />,
      );
      const button = screen.getByRole('button', { name: /pick a date/i });
      expect(container.firstElementChild).toHaveClass('vero-date-picker');
      expect(container.firstElementChild).toContainElement(button);
      expect(button).not.toHaveClass('vero-date-picker');
      expect(button).toHaveClass('w-48');
      expect(button).toHaveAttribute('data-component', 'date-picker');
      expect(ref.current).toBe(button);
    });

    it('has the same outer element with or without required', () => {
      const { container, rerender } = render(<DatePicker value={undefined} onChange={() => {}} />);
      const outer = container.firstElementChild;
      rerender(<DatePicker required value={undefined} onChange={() => {}} />);
      expect(container.firstElementChild).toBe(outer);
      expect(container.children).toHaveLength(1);
    });
  });

  describe('Accessibility', () => {
    it('has no violations with a selected date', async () => {
      const { container } = render(<LabeledFixture />);
      expectNoViolations(await axe(container));
    });
  });

  // When wrapped in a labeled FormItem, the trigger's associated <label for> would
  // otherwise override its text content as the accessible name, so the selected date
  // would never be read back. The trigger composes label + value via aria-labelledby.
  describe('Accessible name', () => {
    it('reads back both the field label and the selected date', () => {
      render(<LabeledFixture />);
      const trigger = screen.getByRole('button', { name: /Start date/ });
      expect(trigger).toBe(screen.getByRole('button', { name: /January 15, 2026/ }));
    });

    it('falls back to the value when there is no associated label', () => {
      render(<DatePicker value={new Date(2026, 0, 15)} onChange={() => {}} />);
      expect(screen.getByRole('button', { name: /January 15, 2026/ })).not.toBeNull();
    });

    it('reads the date once when aria-labelledby also points at the trigger', () => {
      render(
        <>
          <label htmlFor="start" id="start-label">
            Start date
          </label>
          <DatePicker
            aria-labelledby="start-label start"
            id="start"
            value={new Date(2026, 0, 15)}
            onChange={() => {}}
          />
        </>,
      );
      expect(screen.getByRole('button')).toHaveAccessibleName('Start date January 15, 2026');
    });

    it('reads an aria-label and then the date', () => {
      render(
        <DatePicker aria-label="Start date" value={new Date(2026, 0, 15)} onChange={() => {}} />,
      );
      expect(screen.getByRole('button')).toHaveAccessibleName('Start date January 15, 2026');
    });
  });

  describeScreenReaderNames(screenReaderNames);
});

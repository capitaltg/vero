import { expectNoViolations } from '@/test/utils';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { FormItem } from '../../FormItem';
import type { DateInputChangeDetails, DateInputProps } from '../types';
import { DateInput } from './DateInput';

const setup = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

const Harness = ({ onChange, initial, ...props }: Partial<DateInputProps> & { initial?: Date }) => {
  const [value, setValue] = useState<Date | undefined>(initial);
  return (
    <FormItem hintText="For example: 03/14/2024" label="Appointment date">
      <DateInput
        id="appointment"
        value={value}
        onChange={(date, details) => {
          setValue(date);
          onChange?.(date, details);
        }}
        {...props}
      />
    </FormItem>
  );
};

const input = () => screen.getByRole('textbox', { name: 'Appointment date' });
const calendarButton = () => screen.getByRole('button', { name: /choose date|change date/i });

describe('DateInput', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date(2025, 5, 15));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('Accessibility', () => {
    it('has no violations, empty or with a date', async () => {
      const { container, rerender } = render(<Harness />);
      expectNoViolations(await axe(container));
      rerender(<Harness initial={new Date(2024, 2, 14)} />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with the calendar open', async () => {
      const user = setup();
      render(<Harness />);
      await user.click(calendarButton());
      // The calendar renders in a portal, outside the container, so audit it directly.
      expectNoViolations(await axe(await screen.findByRole('dialog')));
    });

    it('is a labelled text input with the hint as its description and a numeric keypad', () => {
      render(<Harness />);
      expect(input()).toHaveAccessibleDescription('For example: 03/14/2024');
      expect(input()).toHaveAttribute('inputmode', 'numeric');
      expect(input()).toHaveAttribute('maxlength', '10');
    });

    it("names the calendar button with the field's label and the date", async () => {
      const user = setup();
      render(<Harness />);
      expect(
        screen.getByRole('button', { name: 'Appointment date Choose date' }),
      ).toBeInTheDocument();

      await user.type(input(), '03142024');
      expect(
        screen.getByRole('button', { name: 'Appointment date Change date, March 14, 2024' }),
      ).toBeInTheDocument();
    });

    it("uses the input's aria-label in the button's name", () => {
      render(<DateInput aria-label="Start date" onChange={() => {}} />);
      expect(screen.getByRole('textbox', { name: 'Start date' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Start date Choose date' })).toBeInTheDocument();
    });
  });

  describe('typing', () => {
    it('masks the text and reports the date once it is complete', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness onChange={onChange} />);

      await user.type(input(), '0314');
      expect(input()).toHaveValue('03/14');
      expect(onChange).toHaveBeenLastCalledWith(undefined, {
        text: '03/14',
        status: 'incomplete',
      });

      await user.type(input(), '2024');
      expect(input()).toHaveValue('03/14/2024');
      expect(onChange).toHaveBeenLastCalledWith(new Date(2024, 2, 14), {
        text: '03/14/2024',
        status: 'valid',
      });
    });

    it('pads a part-typed month when a separator is typed', async () => {
      const user = setup();
      render(<Harness />);
      await user.type(input(), '3/4/2024');
      expect(input()).toHaveValue('03/04/2024');
    });

    it('reports an impossible date as invalid', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness onChange={onChange} />);
      await user.type(input(), '02302024');
      expect(onChange).toHaveBeenLastCalledWith(undefined, {
        text: '02/30/2024',
        status: 'invalid',
      });
    });

    it('reports a date outside the bounds as unavailable', async () => {
      const user = setup();
      const onChange = vi.fn<(date?: Date, details?: DateInputChangeDetails) => void>();
      render(<Harness maxDate={new Date(2025, 11, 31)} onChange={onChange} />);
      await user.type(input(), '01012026');
      expect(onChange.mock.lastCall?.[1]?.status).toBe('unavailable');
      expect(onChange.mock.lastCall?.[0]).toBeUndefined();
    });

    it('keeps part-typed text when the app passes the undefined date back', async () => {
      const user = setup();
      render(<Harness initial={new Date(2024, 2, 14)} />);
      await user.type(input(), '{Backspace}');
      expect(input()).toHaveValue('03/14/202');
    });

    it('uses the format for the mask', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness format="yyyy-MM-dd" onChange={onChange} />);
      await user.type(input(), '20240314');
      expect(input()).toHaveValue('2024-03-14');
      expect(onChange.mock.lastCall?.[0]).toEqual(new Date(2024, 2, 14));
    });
  });

  describe('pasting', () => {
    it('converts a pasted ISO date to the format', () => {
      const onChange = vi.fn();
      render(<Harness onChange={onChange} />);
      fireEvent.paste(input(), { clipboardData: { getData: () => '2024-03-14' } });
      expect(input()).toHaveValue('03/14/2024');
      expect(onChange.mock.lastCall?.[0]).toEqual(new Date(2024, 2, 14));
    });
  });

  describe('value', () => {
    it('shows the value in the format', () => {
      render(<Harness format="dd.MM.yyyy" initial={new Date(2024, 2, 14)} />);
      expect(input()).toHaveValue('14.03.2024');
    });

    it('follows a value the app sets', () => {
      const { rerender } = render(
        <DateInput aria-label="Date" value={new Date(2024, 2, 14)} onChange={() => {}} />,
      );
      rerender(<DateInput aria-label="Date" value={new Date(2025, 0, 2)} onChange={() => {}} />);
      expect(screen.getByRole('textbox')).toHaveValue('01/02/2025');
      rerender(<DateInput aria-label="Date" value={undefined} onChange={() => {}} />);
      expect(screen.getByRole('textbox')).toHaveValue('');
    });
  });

  describe('calendar', () => {
    it('opens a named dialog on the selected date, and a pick fills the input', async () => {
      const user = setup();
      const onChange = vi.fn();
      render(<Harness initial={new Date(2025, 5, 10)} onChange={onChange} />);

      await user.click(calendarButton());
      const dialog = await screen.findByRole('dialog', { name: 'Choose date' });
      expect(dialog).toBeInTheDocument();
      expect(document.activeElement).toHaveAttribute(
        'aria-label',
        expect.stringMatching(/June 10/),
      );

      await user.click(document.querySelector('[data-day="2025-06-20"]')!.querySelector('button')!);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(input()).toHaveValue('06/20/2025');
      expect(onChange).toHaveBeenLastCalledWith(new Date(2025, 5, 20), {
        text: '06/20/2025',
        status: 'valid',
      });
      expect(calendarButton()).toHaveFocus();
    });

    it('closes on Escape and returns focus to the button', async () => {
      const user = setup();
      render(<Harness />);
      await user.click(calendarButton());
      await screen.findByRole('dialog');
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(calendarButton()).toHaveFocus();
    });

    it('disables days outside the bounds', async () => {
      const user = setup();
      render(<Harness minDate={new Date(2025, 5, 10)} />);
      await user.click(calendarButton());
      await screen.findByRole('dialog');
      const day = (iso: string) =>
        document.querySelector(`[data-day="${iso}"]`)?.querySelector('button');
      expect(day('2025-06-09')).toBeDisabled();
      expect(day('2025-06-10')).toBeEnabled();
    });
  });

  describe('disabled', () => {
    it("blocks typing and doesn't open the calendar", async () => {
      const user = setup();
      render(<Harness isDisabled />);
      expect(input()).toHaveAttribute('aria-disabled', 'true');
      await user.type(input(), '0314');
      expect(input()).toHaveValue('');
      await user.click(calendarButton());
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  describe('forms', () => {
    const hidden = () =>
      document.querySelector<HTMLInputElement>('input[type="hidden"][name="appointment"]');

    it('submits a valid date as yyyy-MM-dd, and an empty string otherwise', async () => {
      const user = setup();
      render(<Harness name="appointment" />);
      expect(hidden()).toHaveValue('');
      await user.type(input(), '0314');
      expect(hidden()).toHaveValue('');
      await user.type(input(), '2024');
      expect(hidden()).toHaveValue('2024-03-14');
    });

    it('puts required on the text input', () => {
      render(<Harness required />);
      expect(input()).toBeRequired();
    });
  });
});

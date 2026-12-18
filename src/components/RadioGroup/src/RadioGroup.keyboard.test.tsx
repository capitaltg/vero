import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { RadioGroup } from './RadioGroup';

const options = [
  { value: 'one', label: 'Option 1' },
  { value: 'two', label: 'Option 2', isDisabled: true },
  { value: 'three', label: 'Option 3' },
];

describe('RadioGroup keyboard', () => {
  describe.each(['default', 'tile', 'button'] as const)('%s style', variant => {
    it('stops the arrow keys on a disabled radio, then moves on', async () => {
      const user = userEvent.setup();
      render(<RadioGroup aria-label="Choices" options={options} variant={variant} />);

      await user.tab();
      expect(screen.getByRole('radio', { name: 'Option 1' })).toHaveFocus();

      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('radio', { name: 'Option 2' })).toHaveFocus();

      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('radio', { name: 'Option 3' })).toHaveFocus();

      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('radio', { name: 'Option 2' })).toHaveFocus();

      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('radio', { name: 'Option 1' })).toHaveFocus();
    });

    it("doesn't select a disabled radio that the arrow keys or Space reach", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <RadioGroup aria-label="Choices" options={options} variant={variant} onChange={onChange} />,
      );

      await user.tab();
      onChange.mockClear();
      await user.keyboard('{ArrowDown}');
      await user.keyboard(' ');
      const disabled = screen.getByRole('radio', { name: 'Option 2' });
      expect(disabled).toHaveFocus();
      expect(disabled).toHaveAttribute('aria-checked', 'false');
      expect(onChange).not.toHaveBeenCalledWith('two');
    });
  });

  describe('selection and wrapping', () => {
    // jsdom doesn't run the click Radix fires when an arrow key focuses a radio, so it can't show
    // the next radio being checked; the Chromium check in the PR covers that.
    it('keeps the checked radio when the arrow keys stop on a disabled one', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <RadioGroup
          aria-label="Choices"
          defaultValue="one"
          options={options}
          onChange={onChange}
        />,
      );

      await user.tab();
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('radio', { name: 'Option 2' })).toHaveFocus();
      expect(screen.getByRole('radio', { name: 'Option 2' })).toHaveAttribute(
        'aria-checked',
        'false',
      );
      expect(screen.getByRole('radio', { name: 'Option 1' })).toHaveAttribute(
        'aria-checked',
        'true',
      );
      expect(onChange).not.toHaveBeenCalled();
    });

    it('moves with Left and Right in a horizontal group', async () => {
      const user = userEvent.setup();
      render(<RadioGroup aria-label="Choices" options={options} orientation="horizontal" />);

      await user.tab();
      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('radio', { name: 'Option 2' })).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('radio', { name: 'Option 3' })).toHaveFocus();
      await user.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(screen.getByRole('radio', { name: 'Option 1' })).toHaveFocus();
    });

    it('wraps from a disabled last radio to the first', async () => {
      const user = userEvent.setup();
      render(
        <RadioGroup
          aria-label="Choices"
          options={[
            { value: 'one', label: 'Option 1' },
            { value: 'two', label: 'Option 2' },
            { value: 'three', label: 'Option 3', isDisabled: true },
          ]}
        />,
      );

      await user.tab();
      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('radio', { name: 'Option 3' })).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('radio', { name: 'Option 1' })).toHaveFocus();
    });
  });
});

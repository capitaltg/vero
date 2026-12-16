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
    it('moves the arrow keys past a disabled radio', async () => {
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
});

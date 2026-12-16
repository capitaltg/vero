import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox (default style)', () => {
  describe('Label activation', () => {
    it('toggles when the label is clicked, without an id', async () => {
      const user = userEvent.setup();
      const onCheckedChange = vi.fn();
      render(<Checkbox label="Accept terms" onCheckedChange={onCheckedChange} />);
      await user.click(screen.getByText('Accept terms'));
      expect(onCheckedChange).toHaveBeenCalledWith(true);
    });

    it('toggles when the description is clicked, without an id', async () => {
      const user = userEvent.setup();
      const onCheckedChange = vi.fn();
      render(
        <Checkbox
          description="You can change this later."
          label="Accept terms"
          onCheckedChange={onCheckedChange}
        />,
      );
      await user.click(screen.getByText('You can change this later.'));
      expect(onCheckedChange).toHaveBeenCalledWith(true);
    });

    it('keeps an id that is passed', () => {
      render(<Checkbox id="terms" label="Accept terms" />);
      const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
      expect(checkbox).toHaveAttribute('id', 'terms');
      expect(screen.getByText('Accept terms')).toHaveAttribute('for', 'terms');
    });

    it('does not toggle from the label when disabled', async () => {
      // The disabled label has pointer-events: none; click it anyway, as a script would.
      const user = userEvent.setup({ pointerEventsCheck: 0 });
      const onCheckedChange = vi.fn();
      render(<Checkbox isDisabled label="Accept terms" onCheckedChange={onCheckedChange} />);
      await user.click(screen.getByText('Accept terms'));
      expect(onCheckedChange).not.toHaveBeenCalled();
    });
  });
});

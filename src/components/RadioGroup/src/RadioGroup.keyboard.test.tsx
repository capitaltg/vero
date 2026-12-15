import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RadioGroup } from './RadioGroup';

const options = [
  { value: 'first', label: 'First' },
  { value: 'disabled', label: 'Disabled', isDisabled: true },
  { value: 'last', label: 'Last' },
];

describe('RadioGroup keyboard navigation past a disabled option', () => {
  it.each(['default', 'tile', 'button'] as const)(
    'keeps focus moving in the %s variant',
    async variant => {
      const onChange = vi.fn();
      render(
        <RadioGroup
          aria-label="Example"
          defaultValue="first"
          options={options}
          orientation="horizontal"
          variant={variant}
          onChange={onChange}
        />,
      );
      const first = screen.getByRole('radio', { name: 'First' });
      const unavailable = screen.getByRole('radio', { name: 'Disabled' });
      const last = screen.getByRole('radio', { name: 'Last' });

      act(() => first.focus());
      fireEvent.keyDown(first, { key: 'ArrowRight' });
      await waitFor(() => expect(unavailable).toHaveFocus());
      fireEvent.keyUp(unavailable, { key: 'ArrowRight' });
      expect(unavailable).toHaveAttribute('aria-disabled', 'true');
      fireEvent.keyDown(unavailable, { key: ' ' });
      fireEvent.keyDown(unavailable, { key: 'Enter' });
      fireEvent.click(unavailable);
      expect(onChange).not.toHaveBeenCalled();
      expect(first).toBeChecked();

      fireEvent.keyDown(unavailable, { key: 'ArrowRight' });
      await waitFor(() => expect(last).toHaveFocus());
      fireEvent.keyUp(last, { key: 'ArrowRight' });
      expect(last).toBeChecked();
      expect(onChange.mock.calls).toEqual([['last']]);
    },
  );
});

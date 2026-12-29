import { Input } from '@/components/Input';
import { Textarea } from '@/components/Textarea';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

describe.each([Input, Textarea])('disabled $displayName', Field => {
  it('prevents edits that arrive without a key press while disabled', () => {
    const { rerender } = render(<Field isDisabled defaultValue="Example" />);
    const field = screen.getByRole('textbox');
    const insertText = () =>
      fireEvent(field, new InputEvent('beforeinput', { cancelable: true, data: 'XYZ' }));

    field.focus();
    expect(field).toHaveFocus();
    expect(field).toHaveAttribute('aria-disabled', 'true');
    expect(insertText()).toBe(false);

    rerender(<Field defaultValue="Example" />);
    expect(insertText()).toBe(true);
  });

  it('restores the value after a non-cancelable composition edit', () => {
    const onChange = vi.fn();
    render(<Field isDisabled defaultValue="Example" onChange={onChange} />);
    const field = screen.getByRole('textbox');

    fireEvent(field, new InputEvent('beforeinput', { inputType: 'insertCompositionText' }));
    fireEvent.input(field, { target: { value: 'Example字' } });

    expect(field).toHaveValue('Example');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('allows caret movement, selection and copying', () => {
    render(<Field isDisabled defaultValue="Example" />);
    const field = screen.getByRole('textbox');

    for (const key of [
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'Home',
      'End',
      'PageUp',
      'PageDown',
    ]) {
      expect(fireEvent.keyDown(field, { key })).toBe(true);
    }
    expect(fireEvent.keyDown(field, { key: 'ArrowRight', shiftKey: true })).toBe(true);
    for (const key of ['a', 'c']) {
      expect(fireEvent.keyDown(field, { key, ctrlKey: true })).toBe(true);
      expect(fireEvent.keyDown(field, { key, metaKey: true })).toBe(true);
    }
    expect(fireEvent.copy(field)).toBe(true);
  });

  it('still blocks typing, cutting, pasting and dropping text', () => {
    render(<Field isDisabled />);
    const field = screen.getByRole('textbox');

    expect(fireEvent.keyDown(field, { key: 'a' })).toBe(false);
    expect(fireEvent.cut(field)).toBe(false);
    expect(fireEvent.paste(field)).toBe(false);
    expect(fireEvent.drop(field)).toBe(false);
  });
});

it('still blocks arrow keys that would change a disabled number input', () => {
  render(<Input isDisabled type="number" />);
  expect(fireEvent.keyDown(screen.getByRole('spinbutton'), { key: 'ArrowUp' })).toBe(false);
});

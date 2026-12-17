import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import type { DateInputProps } from '../types';
import { DateInput } from './DateInput';

/*
 * Editing in the middle of the text, where DateInput sets the value and caret itself during
 * the input event so the caret stays put. These tests fire the browser's input event
 * directly, with the value and caret a browser gives.
 *
 * They're in their own file because user-event can't be used for them, or alongside them:
 * once any test in a file calls `userEvent.setup()`, user-event patches each input that gets
 * focus to track its value and caret, and the patch undoes a value set in the event.
 */

const Harness = ({
  initial,
  onChange,
}: {
  initial?: Date;
  onChange?: DateInputProps['onChange'];
}) => {
  const [value, setValue] = useState<Date | undefined>(initial);
  return (
    <DateInput
      aria-label="Date"
      value={value}
      onChange={(date, details) => {
        setValue(date);
        onChange?.(date, details);
      }}
    />
  );
};

const input = () => screen.getByRole('textbox', { name: 'Date' }) as HTMLInputElement;

/** Gives the input `value` with the caret at `caret`, as the browser does, and fires `input`. */
const edit = (value: string, caret: number, inputType: string) => {
  const field = input();
  act(() => {
    field.focus();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field, value);
    field.setSelectionRange(caret, caret);
    field.dispatchEvent(new InputEvent('input', { bubbles: true, inputType }));
  });
  return field;
};

describe('DateInput editing in the middle', () => {
  it('deletes the digit before a separator on Backspace, keeping the caret there', () => {
    render(<Harness initial={new Date(2024, 11, 31)} />);
    // Backspace just after the first "/" of "12/31/2024" removes only the "/".
    const field = edit('1231/2024', 2, 'deleteContentBackward');
    // "2" goes instead, and the later digits move up.
    expect(field).toHaveValue('13/12/024');
    expect(field.selectionStart).toBe(1);
  });

  it('deletes the digit after a separator on Delete', () => {
    render(<Harness initial={new Date(2024, 11, 31)} />);
    // Delete just before the first "/".
    const field = edit('1231/2024', 2, 'deleteContentForward');
    expect(field).toHaveValue('12/12/024');
  });

  it('keeps the caret in place, and reports nothing, when a letter is typed', () => {
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    fireEvent.change(input(), { target: { value: '12/31' } });
    onChange.mockClear();
    // "a" typed after the "1".
    const field = edit('1a2/31', 2, 'insertText');
    expect(field).toHaveValue('12/31');
    expect(field.selectionStart).toBe(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("doesn't pad digits when editing in the middle", () => {
    render(<Harness initial={new Date(2024, 11, 31)} />);
    // "4" typed just after "12/" of "12/31/2024": the later digits shift, as before.
    const field = edit('12/431/2024', 4, 'insertText');
    expect(field).toHaveValue('12/43/1202');
    expect(field.selectionStart).toBe(4);
  });
});

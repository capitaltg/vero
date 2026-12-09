import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import { FormValueInput } from './FormValueInput';

type Props = Omit<Parameters<typeof FormValueInput>[0], 'controlRef'>;

/** A form with the input over a button, as the date pickers use it. */
const Harness = (props: Props) => {
  const controlRef = useRef<HTMLButtonElement>(null);
  return (
    <form aria-label="Booking">
      <div className="relative">
        <FormValueInput controlRef={controlRef} {...props} />
        <button ref={controlRef} type="button">
          Pick a date
        </button>
      </div>
    </form>
  );
};

const form = () => screen.getByRole('form', { name: 'Booking' }) as HTMLFormElement;
const input = () => form().querySelector('input');
const checkedInput = () => form().querySelector('input')!;

describe('FormValueInput', () => {
  it('renders nothing without a name or required', () => {
    render(<Harness value="2025-06-15" />);
    expect(input()).toBeNull();
  });

  describe('without required', () => {
    it('is a hidden input that submits the value', () => {
      render(<Harness name="appointment" value="2025-06-15" />);
      expect(input()).toHaveAttribute('type', 'hidden');
      expect(new FormData(form()).get('appointment')).toBe('2025-06-15');
    });

    it("doesn't block the form, even with no value or a validation message", () => {
      render(<Harness name="appointment" validationMessage="Choose an end date." value="" />);
      expect(form().checkValidity()).toBe(true);
    });
  });

  describe('with required', () => {
    it('is a checked input hidden from screen readers and the tab order', () => {
      render(<Harness required name="appointment" value="" />);
      expect(checkedInput()).not.toHaveAttribute('type', 'hidden');
      expect(checkedInput()).toBeRequired();
      expect(checkedInput()).toHaveAttribute('aria-hidden', 'true');
      expect(checkedInput()).toHaveAttribute('tabindex', '-1');
    });

    it('blocks the form while the value is empty, and lets a value through', () => {
      const { rerender } = render(<Harness required name="appointment" value="" />);
      expect(form().checkValidity()).toBe(false);
      expect(checkedInput().validity.valueMissing).toBe(true);

      rerender(<Harness required name="appointment" value="2025-06-15" />);
      expect(form().checkValidity()).toBe(true);
      expect(new FormData(form()).get('appointment')).toBe('2025-06-15');
    });

    it('blocks a value with a validation message, showing that message', () => {
      render(
        <Harness required name="trip" validationMessage="Choose an end date." value="2025-06-15" />,
      );
      expect(form().checkValidity()).toBe(false);
      expect(checkedInput().validationMessage).toBe('Choose an end date.');
    });

    it('reports an empty value as missing, not with the validation message', () => {
      render(<Harness required name="trip" validationMessage="Choose an end date." value="" />);
      expect(checkedInput().validity.valueMissing).toBe(true);
      expect(checkedInput().validity.customError).toBe(false);
    });

    it('clears the message once it is removed', () => {
      const { rerender } = render(
        <Harness required name="trip" validationMessage="Choose an end date." value="2025-06-15" />,
      );
      rerender(<Harness required name="trip" value="2025-06-15,2025-06-20" />);
      expect(form().checkValidity()).toBe(true);
    });

    it('checks the value as soon as required is turned on', () => {
      const { rerender } = render(
        <Harness name="trip" validationMessage="Choose an end date." value="2025-06-15" />,
      );
      expect(form().checkValidity()).toBe(true);

      rerender(
        <Harness required name="trip" validationMessage="Choose an end date." value="2025-06-15" />,
      );
      expect(checkedInput().validationMessage).toBe('Choose an end date.');
      expect(form().checkValidity()).toBe(false);
    });

    it('blocks the form without a name, and submits nothing', () => {
      render(<Harness required value="" />);
      expect(checkedInput()).not.toHaveAttribute('name');
      expect(form().checkValidity()).toBe(false);
      expect([...new FormData(form()).keys()]).toHaveLength(0);
    });

    it('moves focus to the control when the browser focuses it', () => {
      render(<Harness required name="appointment" value="" />);
      checkedInput().focus();
      expect(screen.getByRole('button', { name: 'Pick a date' })).toHaveFocus();
    });
  });
});

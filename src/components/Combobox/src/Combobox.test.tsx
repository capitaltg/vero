import { FormItem } from '@/components/FormItem';
import { expectNoViolations } from '@/test/utils';
import { fireEvent, render, screen } from '@testing-library/react';
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { Combobox } from './Combobox';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
];

const Fixture = ({ initialValue = '' }: { initialValue?: string }) => {
  const [value, setValue] = useState(initialValue);
  return (
    <Combobox
      options={options}
      placeholder="Select a framework..."
      value={value}
      onChange={setValue}
    />
  );
};

describe('Combobox', () => {
  describe('Accessibility', () => {
    it('has no violations when empty', async () => {
      const { container } = render(<Fixture />);
      const results = await axe(container);
      expectNoViolations(results);
    });

    it('has no violations when a value is selected', async () => {
      const { container } = render(<Fixture initialValue="react" />);
      const results = await axe(container);
      expectNoViolations(results);
    });
  });

  describe('form validation', () => {
    it('blocks an empty required form and submits the selected value', () => {
      const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => event.preventDefault());
      const view = (value: string) => (
        <form onSubmit={onSubmit}>
          <Combobox required name="framework" options={options} value={value} onChange={() => {}} />
          <button type="submit">Save</button>
        </form>
      );
      const { rerender } = render(view(''));
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
      expect(onSubmit).not.toHaveBeenCalled();

      rerender(view('react'));
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
      expect(onSubmit).toHaveBeenCalledOnce();
      const form = screen.getByRole('button', { name: 'Save' }).closest('form')!;
      expect(new FormData(form).get('framework')).toBe('react');
    });

    it('keeps the validation input out of the tab order and focuses the trigger', () => {
      const trigger = createRef<HTMLButtonElement>();
      const { container } = render(
        <Combobox
          ref={trigger}
          required
          name="framework"
          options={options}
          value=""
          onChange={() => {}}
        />,
      );
      const input = container.querySelector<HTMLInputElement>('input[name="framework"]')!;
      expect(input).toHaveAttribute('aria-hidden', 'true');
      expect(input.tabIndex).toBe(-1);
      input.focus();
      expect(screen.getByRole('button')).toHaveFocus();
      expect(trigger.current).toBe(screen.getByRole('button'));
    });

    it('retains the named value shape for disabled comboboxes without blocking submission', () => {
      const { container } = render(
        <form>
          <Combobox
            isDisabled
            required
            name="framework"
            options={options}
            value=""
            onChange={() => {}}
          />
        </form>,
      );
      const form = container.querySelector('form')!;
      expect(form.checkValidity()).toBe(true);
      expect(new FormData(form).get('framework')).toBe('');
    });
  });

  // The error-border styling in components.css targets the trigger via
  // `button[data-component="combobox"]`, so this attribute must remain
  // present for the red border to show inside a FormItem with errorText.
  it('renders a trigger with the data-component selector used for error styling', () => {
    const { container } = render(
      <FormItem elementId="framework" errorText="Required">
        <Fixture />
      </FormItem>,
    );

    expect(container.querySelector('[data-error="true"]')).not.toBeNull();
    expect(container.querySelector('button[data-component="combobox"]')).not.toBeNull();
  });
});

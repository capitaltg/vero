import { FormItem } from '@/components/FormItem';
import { expectNoViolations } from '@/test/utils';
import { render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Combobox } from './Combobox';
import { describeScreenReaderNames } from '@/test/screenReaderNames';
import { screenReaderNames } from '../stories/screenReaderNames';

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

  // When wrapped in a labeled FormItem, the trigger's associated <label for> would
  // otherwise override its text content as the accessible name, so the selected value
  // would never be read back. The trigger composes label + value via aria-labelledby.
  describe('Accessible name', () => {
    const LabeledFixture = ({ initialValue = 'react' }: { initialValue?: string }) => {
      const [value, setValue] = useState(initialValue);
      return (
        <FormItem elementId="framework" label="Framework">
          <Combobox id="framework" options={options} value={value} onChange={setValue} />
        </FormItem>
      );
    };

    it('reads back both the field label and the selected value', () => {
      render(<LabeledFixture />);
      expect(screen.getByRole('button', { name: /Framework/ })).not.toBeNull();
      expect(screen.getByRole('button', { name: /React/ })).not.toBeNull();
      expect(screen.getByRole('button', { name: /Framework/ })).toBe(
        screen.getByRole('button', { name: /React/ }),
      );
    });

    it('falls back to the value when there is no associated label', () => {
      render(
        <Combobox
          options={options}
          placeholder="Select a framework..."
          value="vue"
          onChange={() => {}}
        />,
      );
      expect(screen.getByRole('button', { name: 'Vue' })).not.toBeNull();
    });

    it('reads the label and then the chosen option, once each', () => {
      render(<LabeledFixture />);
      expect(screen.getByRole('button')).toHaveAccessibleName('Framework React');
    });

    it('reads an aria-label and then the chosen option', () => {
      render(<Combobox aria-label="Framework" options={options} value="vue" onChange={() => {}} />);
      expect(screen.getByRole('button')).toHaveAccessibleName('Framework Vue');
    });
  });

  describe('required', () => {
    const renderInForm = (value = '') =>
      render(
        <form aria-label="Signup">
          <Combobox
            required
            aria-label="Framework"
            name="framework"
            options={options}
            value={value}
            onChange={() => {}}
          />
        </form>,
      );
    const form = () => screen.getByRole('form', { name: 'Signup' }) as HTMLFormElement;
    const valueInput = () => document.querySelector<HTMLInputElement>('input[name="framework"]')!;
    const trigger = () => screen.getByRole('button', { name: /Framework/ });

    it('blocks the form until an option is chosen', () => {
      const { unmount } = renderInForm();
      expect(form().checkValidity()).toBe(false);
      unmount();

      renderInForm('vue');
      expect(form().checkValidity()).toBe(true);
      expect(new FormData(form()).get('framework')).toBe('vue');
    });

    it('checks an input hidden from screen readers and the tab order', () => {
      renderInForm();
      expect(valueInput()).not.toHaveAttribute('type', 'hidden');
      expect(valueInput()).toHaveAttribute('aria-hidden', 'true');
      expect(valueInput()).toHaveAttribute('tabindex', '-1');
    });

    it('moves focus to the trigger when the browser focuses the input', () => {
      renderInForm();
      valueInput().focus();
      expect(trigger()).toHaveFocus();
    });

    it("doesn't put aria-required on the trigger", () => {
      renderInForm();
      expect(trigger()).not.toHaveAttribute('aria-required');
    });

    it('keeps a plain hidden input when not required', () => {
      render(<Combobox name="framework" options={options} value="vue" onChange={() => {}} />);
      expect(valueInput()).toHaveAttribute('type', 'hidden');
      expect(valueInput()).toHaveValue('vue');
    });

    it('renders no input without a name or required', () => {
      const { container } = render(<Combobox options={options} value="" onChange={() => {}} />);
      expect(container.querySelector('input')).toBeNull();
    });

    it('has no violations when required', async () => {
      const { container } = renderInForm();
      expectNoViolations(await axe(container));
    });
  });

  describe('markup', () => {
    it('puts vero-combobox on its outer element, and className and ref on the trigger', () => {
      const ref = { current: null as HTMLButtonElement | null };
      const { container } = render(
        <Combobox ref={ref} className="w-48" options={options} value="" onChange={() => {}} />,
      );
      const button = screen.getByRole('button');
      expect(container.firstElementChild).toHaveClass('vero-combobox');
      expect(container.firstElementChild).toContainElement(button);
      expect(button).not.toHaveClass('vero-combobox');
      expect(button).toHaveClass('w-48');
      expect(button).toHaveAttribute('data-component', 'combobox');
      expect(ref.current).toBe(button);
    });

    it('has the same outer element with or without required', () => {
      const { container, rerender } = render(
        <Combobox options={options} value="" onChange={() => {}} />,
      );
      const outer = container.firstElementChild;
      rerender(<Combobox required options={options} value="" onChange={() => {}} />);
      expect(container.firstElementChild).toBe(outer);
      expect(container.children).toHaveLength(1);
    });
  });

  describeScreenReaderNames(screenReaderNames);
});

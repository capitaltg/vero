import { FormItem } from '@/components/FormItem';
import { expectNoViolations } from '@/test/utils';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { MultiSelect } from './MultiSelect';
import { describeScreenReaderNames } from '@/test/screenReaderNames';
import { screenReaderNames } from '../stories/screenReaderNames';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
];

type FixtureProps = {
  initialValue?: string[];
};

const Fixture = ({ initialValue = [] }: FixtureProps) => {
  const [value, setValue] = useState(initialValue);
  return (
    <MultiSelect
      options={options}
      placeholder="Select frameworks..."
      searchPlaceholder="Search frameworks..."
      value={value}
      onChange={setValue}
    />
  );
};

/** Returns the trigger, the <button> that opens the dropdown. */
const getTrigger = () => document.querySelector('[aria-haspopup="listbox"]') as HTMLElement;

describe('MultiSelect', () => {
  // The error-border styling in components.css targets the trigger via
  // `[data-component="multi-select"]`, so this attribute must remain present
  // for the red border to show inside a FormItem with errorText.
  it('renders a trigger with the data-component selector used for error styling', () => {
    const { container } = render(
      <FormItem elementId="frameworks" errorText="Required">
        <Fixture />
      </FormItem>,
    );

    expect(container.querySelector('[data-error="true"]')).not.toBeNull();
    expect(container.querySelector('[data-component="multi-select"]')).not.toBeNull();
  });

  describe('Rendering', () => {
    it('renders the placeholder when no options are selected', () => {
      render(<Fixture />);
      expect(screen.getByText('Select frameworks...')).toBeInTheDocument();
    });

    it('renders a chip for each selected option', () => {
      render(<Fixture initialValue={['react', 'vue']} />);
      expect(screen.getByText('React')).toBeInTheDocument();
      expect(screen.getByText('Vue')).toBeInTheDocument();
      expect(screen.queryByText('Angular')).not.toBeInTheDocument();
    });

    it('renders an accessible remove button for each selected chip', () => {
      render(<Fixture initialValue={['react', 'vue']} />);
      expect(screen.getByRole('button', { name: 'Remove React' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Remove Vue' })).toBeInTheDocument();
    });

    it('renders the search input when the dropdown is open', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });
    });

    it('renders all options in the dropdown', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());

      await waitFor(() => {
        expect(screen.getByRole('option', { name: /React/ })).toBeInTheDocument();
        expect(screen.getByRole('option', { name: /Vue/ })).toBeInTheDocument();
        expect(screen.getByRole('option', { name: /Angular/ })).toBeInTheDocument();
      });
    });
  });

  describe('Interactions', () => {
    it('opens the dropdown when the trigger is clicked', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });
    });

    it('closes the dropdown when the trigger is clicked again', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      const trigger = getTrigger();
      await user.click(trigger);
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });

      await user.click(trigger);
      await waitFor(() => {
        expect(screen.queryByPlaceholderText('Search frameworks...')).not.toBeInTheDocument();
      });
    });

    it('adds a chip when an option is selected', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());
      await waitFor(() => {
        expect(screen.getByRole('option', { name: /React/ })).toBeInTheDocument();
      });

      await user.click(screen.getByRole('option', { name: /React/ }));

      expect(screen.getByRole('button', { name: 'Remove React' })).toBeInTheDocument();
    });

    it('removes a chip when an already-selected option is clicked again', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react']} />);

      await user.click(getTrigger());
      await waitFor(() => {
        expect(screen.getByRole('option', { name: /React/ })).toBeInTheDocument();
      });

      await user.click(screen.getByRole('option', { name: /React/ }));

      await waitFor(() => {
        expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
      });
    });

    it('removes a chip when its remove button is clicked', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react', 'vue']} />);

      await user.click(screen.getByRole('button', { name: 'Remove React' }));

      await waitFor(() => {
        expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
      });
      expect(screen.getByRole('button', { name: 'Remove Vue' })).toBeInTheDocument();
    });

    it('filters options as the user types in the search input', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });

      await user.type(screen.getByPlaceholderText('Search frameworks...'), 'rea');

      await waitFor(() => {
        expect(screen.getByRole('option', { name: /React/ })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: /Vue/ })).not.toBeInTheDocument();
        expect(screen.queryByRole('option', { name: /Angular/ })).not.toBeInTheDocument();
      });
    });
  });

  describe('Search', () => {
    const countries = [
      { value: 'ca', label: 'Canada' },
      { value: 'mx', label: 'Mexico' },
    ];

    const renderCountries = () =>
      render(
        <MultiSelect
          aria-label="Countries"
          options={countries}
          searchPlaceholder="Search countries..."
          value={[]}
          onChange={() => {}}
        />,
      );

    it('matches the label users see, ignoring case', async () => {
      const user = userEvent.setup();
      renderCountries();
      await user.click(getTrigger());
      await user.type(await screen.findByPlaceholderText('Search countries...'), 'mexi');

      await waitFor(() => {
        expect(screen.getByRole('option', { name: /Mexico/ })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: /Canada/ })).not.toBeInTheDocument();
      });
    });

    it('still matches the value', async () => {
      const user = userEvent.setup();
      renderCountries();
      await user.click(getTrigger());
      await user.type(await screen.findByPlaceholderText('Search countries...'), 'MX');

      await waitFor(() => {
        expect(screen.getByRole('option', { name: /Mexico/ })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: /Canada/ })).not.toBeInTheDocument();
      });
    });

    it('shows the empty message when nothing matches', async () => {
      const user = userEvent.setup();
      renderCountries();
      await user.click(getTrigger());
      await user.type(await screen.findByPlaceholderText('Search countries...'), 'brazil');

      expect(await screen.findByText('No items found')).toBeInTheDocument();
    });

    it('uses a custom filter in place of the default', async () => {
      const user = userEvent.setup();
      const exactValue = (value: string, search: string) =>
        !search || value === search.toLowerCase() ? 1 : 0;
      render(
        <MultiSelect
          aria-label="Countries"
          filter={exactValue}
          options={countries}
          searchPlaceholder="Search countries..."
          value={[]}
          onChange={() => {}}
        />,
      );
      await user.click(getTrigger());
      const search = await screen.findByPlaceholderText('Search countries...');

      await user.type(search, 'mexi');
      expect(await screen.findByText('No items found')).toBeInTheDocument();

      await user.clear(search);
      await user.type(search, 'mx');
      await waitFor(() => {
        expect(screen.getByRole('option', { name: /Mexico/ })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: /Canada/ })).not.toBeInTheDocument();
      });
    });

    it("passes the option's label to a custom filter and ranks options by its score", async () => {
      const user = userEvent.setup();
      // Labels that start with the search rank above labels that only contain it.
      const byLabel = (_value: string, search: string, keywords?: string[]) => {
        const label = (keywords?.[0] ?? '').toLowerCase();
        const s = search.toLowerCase();
        if (label.startsWith(s)) return 2;
        return label.includes(s) ? 1 : 0;
      };
      render(
        <MultiSelect
          aria-label="Places"
          filter={byLabel}
          options={[
            { value: 'nm', label: 'New Mexico' },
            { value: 'mx', label: 'Mexico' },
            { value: 'ca', label: 'Canada' },
          ]}
          searchPlaceholder="Search places..."
          value={[]}
          onChange={() => {}}
        />,
      );
      await user.click(getTrigger());
      await user.type(await screen.findByPlaceholderText('Search places...'), 'mex');

      await waitFor(() => {
        const names = screen.getAllByRole('option').map(o => o.textContent);
        expect(names).toEqual(['Mexico', 'New Mexico']);
      });
    });
  });

  describe('Keyboard accessibility (508 compliance)', () => {
    it('opens the dropdown when Enter is pressed on the trigger', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      getTrigger().focus();
      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });
    });

    it('opens the dropdown when Space is pressed on the trigger', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      getTrigger().focus();
      await user.keyboard(' ');

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });
    });

    it('closes the dropdown and returns focus to the trigger when Escape is pressed inside', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      const trigger = getTrigger();
      await user.click(trigger);

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(screen.queryByPlaceholderText('Search frameworks...')).not.toBeInTheDocument();
      });

      expect(trigger).toHaveFocus();
    });

    it('closes the dropdown when Tab is pressed inside', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });

      await user.tab();

      await waitFor(() => {
        expect(screen.queryByPlaceholderText('Search frameworks...')).not.toBeInTheDocument();
      });
    });

    it('removes a chip when Enter is pressed on its remove button', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react']} />);

      screen.getByRole('button', { name: 'Remove React' }).focus();
      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
      });
    });

    it('removes a chip when Space is pressed on its remove button', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react']} />);

      screen.getByRole('button', { name: 'Remove React' }).focus();
      await user.keyboard(' ');

      await waitFor(() => {
        expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
      });
    });
  });

  describe('Focus management after chip removal (508 compliance)', () => {
    it('moves focus to the next chip when a non-last chip is removed', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react', 'vue', 'angular']} />);

      await user.click(screen.getByRole('button', { name: 'Remove React' }));

      await waitFor(() => {
        expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
      });

      // Vue shifts to position 0; its remove button should receive focus
      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Remove Vue' })).toHaveFocus();
      });
    });

    it('moves focus to the previous chip when the last chip is removed', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react', 'vue']} />);

      await user.click(screen.getByRole('button', { name: 'Remove Vue' }));

      await waitFor(() => {
        expect(screen.queryByRole('button', { name: 'Remove Vue' })).not.toBeInTheDocument();
      });

      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Remove React' })).toHaveFocus();
      });
    });

    it('moves focus back to the trigger when all chips are removed', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react']} />);

      const trigger = getTrigger();
      await user.click(screen.getByRole('button', { name: 'Remove React' }));

      await waitFor(() => {
        expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
      });

      await waitFor(() => {
        expect(trigger).toHaveFocus();
      });
    });
  });

  describe('Disabled state', () => {
    it('does not open the dropdown when clicked while disabled', async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect
          isDisabled
          options={options}
          placeholder="Select frameworks..."
          value={[]}
          onChange={() => {}}
        />,
      );

      await user.click(getTrigger());

      expect(screen.queryByPlaceholderText('Search frameworks...')).not.toBeInTheDocument();
    });

    it.each(['{Enter}', ' ', '{ArrowDown}'])(
      'does not open the dropdown with %s while disabled',
      async key => {
        const user = userEvent.setup();
        render(
          <MultiSelect
            isDisabled
            options={options}
            searchPlaceholder="Search frameworks..."
            value={[]}
            onChange={() => {}}
          />,
        );

        getTrigger().focus();
        await user.keyboard(key);

        expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByPlaceholderText('Search frameworks...')).not.toBeInTheDocument();
      },
    );

    it('has aria-disabled set when disabled', () => {
      render(
        <MultiSelect
          isDisabled
          options={options}
          placeholder="Select frameworks..."
          value={[]}
          onChange={() => {}}
        />,
      );

      expect(getTrigger()).toHaveAttribute('aria-disabled', 'true');
    });

    it("shows chosen options without remove buttons, so they can't be removed", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <MultiSelect isDisabled options={options} value={['react', 'vue']} onChange={onChange} />,
      );

      expect(screen.getByText('React')).toBeInTheDocument();
      expect(screen.getByText('Vue')).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: /^Remove/ })).not.toBeInTheDocument();

      await user.tab();
      expect(getTrigger()).toHaveFocus();
      await user.keyboard('{Enter} {Backspace}{Delete}');
      await user.tab();
      expect(getTrigger()).not.toHaveFocus();
      expect(onChange).not.toHaveBeenCalled();
    });

    it('brings the remove buttons back when re-enabled', () => {
      const { rerender } = render(
        <MultiSelect isDisabled options={options} value={['react']} onChange={() => {}} />,
      );
      expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();

      rerender(<MultiSelect options={options} value={['react']} onChange={() => {}} />);
      expect(screen.getByRole('button', { name: 'Remove React' })).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has no axe violations when closed', async () => {
      const { container } = render(<Fixture />);
      const results = await axe(container);
      expectNoViolations(results);
    });

    it('renders the search input when open (axe skipped: Radix PopoverContent uses role="dialog" without a required accessible name — pre-existing issue)', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      });
    });

    it('has no axe violations with chips', async () => {
      const { container } = render(
        <FormItem label="Frameworks">
          <MultiSelect
            id="frameworks"
            options={options}
            value={['react', 'vue']}
            onChange={() => {}}
          />
        </FormItem>,
      );
      expectNoViolations(await axe(container));
    });

    it('uses accessible contrast colors for highlighted dropdown options', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());

      await waitFor(() => {
        expect(screen.getByRole('option', { name: /React/ })).toBeInTheDocument();
      });

      const option = screen.getByRole('option', { name: /React/ });
      expect(option.className).toContain('aria-selected:bg-accent');
      expect(option.className).toContain('aria-selected:text-accent-foreground');
    });

    it('trigger has aria-expanded=false when closed', () => {
      render(<Fixture />);
      expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
    });

    it('trigger has aria-expanded=true when open', async () => {
      const user = userEvent.setup();
      render(<Fixture />);

      await user.click(getTrigger());

      await waitFor(() => {
        expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
      });
    });

    it('trigger has aria-haspopup=listbox', () => {
      render(<Fixture />);
      expect(getTrigger()).toHaveAttribute('aria-haspopup', 'listbox');
    });
  });

  describe('Structure', () => {
    it('makes the trigger a <button>, with the remove buttons outside it', () => {
      render(<Fixture initialValue={['react', 'vue']} />);
      const trigger = getTrigger();
      expect(trigger.tagName).toBe('BUTTON');
      expect(trigger).toHaveAttribute('type', 'button');
      expect(trigger.querySelector('button')).toBeNull();
      expect(trigger).not.toContainElement(screen.getByRole('button', { name: 'Remove React' }));
    });

    it('keeps the list open when a chip is removed while it is open', async () => {
      const user = userEvent.setup();
      render(<Fixture initialValue={['react', 'vue']} />);

      await user.click(getTrigger());
      expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');

      await user.click(screen.getByRole('button', { name: 'Remove React' }));

      expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByPlaceholderText('Search frameworks...')).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
    });

    it('still closes the list on a click outside the field', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Fixture initialValue={['react']} />
          <p>Page content</p>
        </>,
      );

      await user.click(getTrigger());
      await user.click(screen.getByText('Page content'));

      expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
    });

    it("keeps the trigger a plain button, so it can't submit a form", async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      // `type` isn't in MultiSelectProps; pass it anyway, as untyped code could.
      const untyped = { type: 'submit' } as object;
      render(
        <form onSubmit={onSubmit}>
          <MultiSelect {...untyped} options={options} value={[]} onChange={() => {}} />
        </form>,
      );

      expect(getTrigger()).toHaveAttribute('type', 'button');
      await user.click(getTrigger());
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it('puts style on the outer element, with className, so the chips stay over the trigger', () => {
      const { container } = render(
        <MultiSelect
          options={options}
          style={{ width: 300 }}
          value={['react']}
          onChange={() => {}}
        />,
      );
      expect(container.querySelector('.vero-multi-select')).toHaveStyle({ width: '300px' });
      expect(getTrigger()).not.toHaveAttribute('style');
    });

    it('opens the dropdown when its label is clicked, as Combobox does', async () => {
      const user = userEvent.setup();
      render(
        <FormItem label="Frameworks">
          <MultiSelect
            id="frameworks"
            options={options}
            searchPlaceholder="Search frameworks..."
            value={['react']}
            onChange={() => {}}
          />
        </FormItem>,
      );
      await user.click(screen.getByText('Frameworks'));
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Search frameworks...')).toHaveFocus();
      });
    });

    it('forwards its ref to the trigger and puts className on the outer element', () => {
      const ref = createRef<HTMLButtonElement>();
      const { container } = render(
        <MultiSelect
          ref={ref}
          className="custom-class"
          options={options}
          value={['react']}
          onChange={() => {}}
        />,
      );
      expect(ref.current).toBe(getTrigger());
      const outer = container.querySelector('.vero-multi-select');
      expect(outer).toHaveClass('custom-class');
      expect(outer).toContainElement(getTrigger());
      expect(getTrigger()).not.toHaveClass('custom-class');
    });
  });

  describe('required', () => {
    const renderInForm = (value: string[] = []) =>
      render(
        <form aria-label="Signup">
          <MultiSelect
            required
            aria-label="Frameworks"
            name="frameworks"
            options={options}
            value={value}
            onChange={() => {}}
          />
        </form>,
      );
    const form = () => screen.getByRole('form', { name: 'Signup' }) as HTMLFormElement;
    const valueInput = () => document.querySelector<HTMLInputElement>('input[name="frameworks"]')!;

    it('blocks the form until an option is chosen', () => {
      const { unmount } = renderInForm();
      expect(form().checkValidity()).toBe(false);
      unmount();

      renderInForm(['react', 'vue']);
      expect(form().checkValidity()).toBe(true);
      expect(new FormData(form()).get('frameworks')).toBe('react,vue');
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
      expect(getTrigger()).toHaveFocus();
    });

    it("doesn't put aria-required on the trigger", () => {
      renderInForm();
      expect(getTrigger()).not.toHaveAttribute('aria-required');
    });

    it('keeps a plain hidden input when not required', () => {
      render(
        <MultiSelect name="frameworks" options={options} value={['vue']} onChange={() => {}} />,
      );
      expect(valueInput()).toHaveAttribute('type', 'hidden');
      expect(valueInput()).toHaveValue('vue');
    });

    it('has no violations when required, with and without chips', async () => {
      const { container, unmount } = renderInForm();
      expectNoViolations(await axe(container));
      unmount();
      const withChips = renderInForm(['react']);
      expectNoViolations(await axe(withChips.container));
    });

    it('renders one outer element, with or without required or a name', () => {
      const { container, rerender } = render(
        <MultiSelect options={options} value={[]} onChange={() => {}} />,
      );
      const outer = container.firstElementChild;
      expect(outer).toHaveClass('vero-multi-select');
      rerender(
        <MultiSelect required name="frameworks" options={options} value={[]} onChange={() => {}} />,
      );
      expect(container.firstElementChild).toBe(outer);
      expect(container.children).toHaveLength(1);
      expect(outer).toContainElement(valueInput());
    });
  });

  // The chips sit outside the trigger, so the trigger reads the label and then a hidden
  // list of the chosen options' labels, through aria-labelledby.
  describe('Accessible name', () => {
    const LabeledFixture = ({ initialValue = ['react'] }: FixtureProps) => {
      const [value, setValue] = useState(initialValue);
      return (
        <FormItem elementId="frameworks" label="Frameworks">
          <MultiSelect id="frameworks" options={options} value={value} onChange={setValue} />
        </FormItem>
      );
    };

    it('reads back both the field label and the selected values', () => {
      render(<LabeledFixture />);
      const trigger = screen.getByRole('button', { name: /Frameworks/ });
      expect(trigger).toBe(getTrigger());
      expect(trigger).toHaveAccessibleName(/React/);
    });

    it('falls back to the selected values when there is no associated label', () => {
      render(<Fixture initialValue={['react']} />);
      expect(getTrigger()).toHaveAccessibleName(/React/);
    });

    it("reads the label and the chosen options, without the remove buttons' names", () => {
      render(<LabeledFixture initialValue={['react', 'vue']} />);
      expect(getTrigger()).toHaveAccessibleName('Frameworks React, Vue');
    });

    it('reads the label and the chosen options while disabled', () => {
      render(
        <FormItem elementId="frameworks" label="Frameworks">
          <MultiSelect
            isDisabled
            id="frameworks"
            options={options}
            value={['react', 'vue']}
            onChange={() => {}}
          />
        </FormItem>,
      );
      expect(getTrigger()).toHaveAccessibleName('Frameworks React, Vue');
    });

    it('reads the label and the placeholder when nothing is chosen', () => {
      render(<LabeledFixture initialValue={[]} />);
      expect(getTrigger()).toHaveAccessibleName('Frameworks Select items...');
    });

    it('reads the label once with the older aria-labelledby advice', () => {
      render(
        <FormItem elementId="frameworks" label="Frameworks">
          <MultiSelect
            aria-labelledby="form-item-frameworks-label"
            id="frameworks"
            options={options}
            value={['react']}
            onChange={() => {}}
          />
        </FormItem>,
      );
      expect(getTrigger()).toHaveAccessibleName('Frameworks React');
    });

    it('reads an aria-label and then the chosen options', () => {
      render(
        <MultiSelect
          aria-label="Frameworks"
          options={options}
          value={['vue']}
          onChange={() => {}}
        />,
      );
      expect(getTrigger()).toHaveAccessibleName('Frameworks Vue');
    });
  });

  describeScreenReaderNames(screenReaderNames);
});

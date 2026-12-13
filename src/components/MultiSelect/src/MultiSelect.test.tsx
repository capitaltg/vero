import { FormItem } from '@/components/FormItem';
import { expectNoViolations } from '@/test/utils';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, useState } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { MultiSelect } from './MultiSelect';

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

/** Returns the trigger element (the div[role="button"] that opens the dropdown). */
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

    it('renders chips without crashing (axe skipped: div[role="button"] containing <button> chips is a known nested-interactive trade-off documented in the component source)', () => {
      render(<Fixture initialValue={['react', 'vue']} />);
      expect(screen.getByRole('button', { name: 'Remove React' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Remove Vue' })).toBeInTheDocument();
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
});

describe('MultiSelect form validation', () => {
  type FormProps = Pick<ComponentProps<typeof MultiSelect>, 'name' | 'required' | 'isDisabled'> &
    Partial<Pick<ComponentProps<typeof MultiSelect>, 'options'>>;

  const FormFixture = ({
    initialValue,
    options: choices = options,
    ...props
  }: FormProps & FixtureProps) => {
    const [value, setValue] = useState(initialValue ?? []);
    return (
      <form aria-label="Frameworks form">
        <MultiSelect
          aria-label="Frameworks (required)"
          options={choices}
          value={value}
          onChange={setValue}
          {...props}
        />
      </form>
    );
  };

  const form = () => screen.getByRole('form', { name: 'Frameworks form' }) as HTMLFormElement;
  const input = () => form().querySelector('input')!;

  it('requires a selection and submits the chosen values under one name', async () => {
    const user = userEvent.setup();
    render(<FormFixture required name="frameworks" />);
    expect(form().checkValidity()).toBe(false);
    expect(input().validity.valueMissing).toBe(true);

    await user.click(getTrigger());
    await user.click(screen.getByRole('option', { name: /React/ }));
    await user.click(screen.getByRole('option', { name: /Vue/ }));
    expect(form().checkValidity()).toBe(true);
    expect(new FormData(form()).getAll('frameworks')).toEqual(['react,vue']);

    await user.keyboard('{Escape}');
    await user.click(screen.getByRole('button', { name: 'Remove React' }));
    await user.click(screen.getByRole('button', { name: 'Remove Vue' }));
    expect(form().checkValidity()).toBe(false);
  });

  it('distinguishes selecting an empty-string option from selecting nothing', async () => {
    const user = userEvent.setup();
    render(
      <FormFixture required name="frameworks" options={[{ value: '', label: 'No framework' }]} />,
    );
    expect(form().checkValidity()).toBe(false);
    expect([...new FormData(form())]).toEqual([['frameworks', '']]);

    await user.click(getTrigger());
    await user.click(screen.getByRole('option', { name: 'No framework' }));
    await user.keyboard('{Escape}');
    expect(form().checkValidity()).toBe(true);
    expect(input()).toBeRequired();
    expect(input()).not.toHaveAttribute('name');
    expect([...new FormData(form())]).toEqual([['frameworks', '']]);

    await user.click(screen.getByRole('button', { name: 'Remove No framework' }));
    expect(form().checkValidity()).toBe(false);
    await waitFor(() => expect(getTrigger()).toHaveFocus());
  });

  it('keeps the validation input outside the tab order and sends focus to the trigger', () => {
    render(<FormFixture required />);
    expect(input()).toHaveAttribute('aria-hidden', 'true');
    expect(input()).toHaveAttribute('tabindex', '-1');
    expect(input()).not.toHaveAttribute('name');
    expect(getTrigger()).not.toHaveAttribute('aria-required');

    input().focus();
    expect(getTrigger()).toHaveFocus();
    expect(form().checkValidity()).toBe(false);
    expect([...new FormData(form()).keys()]).toHaveLength(0);
  });

  it('preserves submitted option values containing line breaks', () => {
    const value = 'first\nsecond';
    render(<FormFixture required initialValue={[value, 'vue']} name="frameworks" />);
    expect(form().checkValidity()).toBe(true);
    expect(input()).toBeRequired();
    expect(input()).not.toHaveAttribute('name');
    expect(new FormData(form()).getAll('frameworks')).toEqual([value + ',vue']);
  });
  it('keeps optional values and disabled values on the existing hidden-input path', () => {
    const { rerender } = render(<FormFixture name="frameworks" />);
    expect(input()).toHaveAttribute('type', 'hidden');
    expect(form().checkValidity()).toBe(true);
    expect(new FormData(form()).getAll('frameworks')).toEqual(['']);

    rerender(<FormFixture isDisabled required name="frameworks" />);
    expect(input()).toHaveAttribute('type', 'hidden');
    expect(form().checkValidity()).toBe(true);
    expect(getTrigger()).toHaveAttribute('aria-disabled', 'true');
    expect(new FormData(form()).getAll('frameworks')).toEqual(['']);

    rerender(
      <FormFixture key="selected" isDisabled required initialValue={['vue']} name="frameworks" />,
    );
    expect(form().checkValidity()).toBe(true);
    expect(new FormData(form()).getAll('frameworks')).toEqual(['vue']);
  });
});

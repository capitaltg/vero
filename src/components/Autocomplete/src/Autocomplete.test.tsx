import { FormItem } from '@/components/FormItem';
import { expectNoViolations } from '@/test/utils';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { Autocomplete } from './Autocomplete';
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
    <Autocomplete
      getOptionLabel={o => o.label}
      getOptionValue={o => o.value}
      options={options}
      placeholder="Select a framework..."
      value={value}
      onChange={setValue}
    />
  );
};

describe('Autocomplete', () => {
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

    // 508: with no associated label the trigger's accessible name falls back to
    // its content — the value plus a visually-hidden "selected" so a screen
    // reader conveys that the text is the current selection.
    it('exposes the value and "selected" in the trigger accessible name', () => {
      const { container } = render(<Fixture initialValue="react" />);
      const trigger = container.querySelector('button[data-component="autocomplete"]');
      expect(trigger).toHaveAccessibleName('React selected');
    });

    it('does not add "selected" to the trigger when nothing is chosen', () => {
      const { container } = render(<Fixture />);
      const trigger = container.querySelector('button[data-component="autocomplete"]');
      expect(trigger).toHaveAccessibleName('Select a framework...');
    });

    // When wrapped in a labeled FormItem, a native <label for> would otherwise
    // become the whole accessible name of the <button> and drop the value. The
    // trigger composes label + value + "selected" via aria-labelledby so a
    // screen reader reads back the field label AND the current selection.
    it('reads back the field label, the value, and "selected" when labeled', () => {
      const LabeledFixture = () => {
        const [value, setValue] = useState('react');
        return (
          <FormItem elementId="framework" label="Framework">
            <Autocomplete
              getOptionLabel={o => o.label}
              getOptionValue={o => o.value}
              id="framework"
              options={options}
              value={value}
              onChange={setValue}
            />
          </FormItem>
        );
      };
      render(<LabeledFixture />);
      const trigger = screen.getByRole('button', { name: 'Framework React selected' });
      expect(trigger).not.toBeNull();
    });
  });

  // The error-border styling in components.css targets the trigger via
  // `button[data-component="autocomplete"]`, so this attribute must remain
  // present for the red border to show inside a FormItem with errorText.
  it('renders a trigger with the data-component selector used for error styling', () => {
    const { container } = render(
      <FormItem elementId="framework" errorText="Required">
        <Fixture />
      </FormItem>,
    );

    expect(container.querySelector('[data-error="true"]')).not.toBeNull();
    expect(container.querySelector('button[data-component="autocomplete"]')).not.toBeNull();
  });

  // 508: the clear control must be a standalone, focusable button with an
  // accessible name — not an interactive element nested inside the trigger button
  // (nested interactive controls are an accessibility violation).
  describe('Clear button', () => {
    it('is not rendered when there is no value', () => {
      render(<Fixture />);
      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
    });

    it('is not rendered while searching with nothing chosen', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture />);
      const trigger = container.querySelector<HTMLButtonElement>(
        'button[data-component="autocomplete"]',
      )!;

      await user.click(trigger);
      await user.type(screen.getByRole('combobox'), 'Rea');
      expect(screen.getByRole('option', { name: /React/ })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();

      // Still not there once the list closes with the search text left in it.
      await user.keyboard('{Escape}');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
    });

    it('stays while searching for another option', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture initialValue="react" />);
      await user.click(container.querySelector('button[data-component="autocomplete"]')!);
      await user.type(screen.getByRole('combobox'), 'Vu');
      expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
    });

    it('renders as a standalone button, not nested inside the trigger', () => {
      const { container } = render(<Fixture initialValue="react" />);
      const clear = screen.getByRole('button', { name: 'Clear' });
      const trigger = container.querySelector('button[data-component="autocomplete"]');

      expect(clear).not.toBeNull();
      expect(trigger).not.toBeNull();
      // The clear button must live outside the trigger's DOM subtree.
      expect(trigger?.contains(clear)).toBe(false);
    });

    it('clears the selected value when clicked', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture initialValue="react" />);
      const trigger = () => container.querySelector('button[data-component="autocomplete"]');

      expect(trigger()).toHaveTextContent('React');
      await user.click(screen.getByRole('button', { name: 'Clear' }));

      expect(trigger()).toHaveTextContent('Select a framework...');
      expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
    });

    // 508: clearing removes the clear button from the DOM, so focus must be
    // returned to the trigger rather than falling to <body>.
    it('moves focus to the trigger when the value is cleared', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture initialValue="react" />);
      const trigger = container.querySelector('button[data-component="autocomplete"]');

      await user.click(screen.getByRole('button', { name: 'Clear' }));

      await waitFor(() => expect(trigger).toHaveFocus());
    });
  });

  // 508: cmdk keeps the combobox aria-activedescendant in sync as the highlight
  // moves, but VoiceOver does not reliably speak activedescendant changes, so
  // the component mirrors announcements into a live region: the suggestion count
  // and how to browse when the list opens/changes, and the highlighted option as
  // the user arrows. The empty-result message and the final selection are
  // announced there too.
  describe('Screen reader announcements', () => {
    const openTrigger = async (user: ReturnType<typeof userEvent.setup>) => {
      await user.click(screen.getByRole('button', { name: /select a framework/i }));
    };

    const announced = (text: string) =>
      waitFor(() =>
        expect(screen.getAllByRole('status').some(node => node.textContent === text)).toBe(true),
      );

    it('announces the count, instructions, and first suggestion when the list opens', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);

      await announced(
        'There are 3 suggestions, use the up and down arrow keys to browse. React, 1 of 3.',
      );
    });

    it('announces each option as it is highlighted with the arrow keys', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);
      await announced(
        'There are 3 suggestions, use the up and down arrow keys to browse. React, 1 of 3.',
      );

      // The first arrow press lands on the first option (nothing is
      // pre-highlighted), so no option is skipped.
      await user.keyboard('{ArrowDown}');
      await announced('React, selected');

      await user.keyboard('{ArrowDown}');
      await announced('Vue, selected');

      await user.keyboard('{ArrowDown}');
      await announced('Angular, selected');
    });

    // Regression: the list-status effect must not re-fire on navigation (its
    // deps used to include the unstable displayOptions/accessors), which
    // clobbered each "<option>, selected" with the count on every arrow.
    it('does not re-announce the list status after navigating to an option', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);
      await announced(
        'There are 3 suggestions, use the up and down arrow keys to browse. React, 1 of 3.',
      );

      await user.keyboard('{ArrowDown}');
      await announced('React, selected');

      // The status region holds only the option announcement; it did not revert.
      const status = screen
        .getAllByRole('status')
        .map(n => n.textContent)
        .filter(Boolean)
        .join('|');
      expect(status).toBe('React, selected');
    });

    it('reads the sole suggestion (singular) when a search narrows to one result', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);
      await user.type(screen.getByPlaceholderText('Select a framework...'), 'ang');

      // The single result's content is read even though the user has not arrowed.
      await announced(
        'There is 1 suggestion, use the up and down arrow keys to browse. Angular, 1 of 1.',
      );
    });

    it('announces when a search returns no results', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);
      await user.type(screen.getByPlaceholderText('Select a framework...'), 'zzz');

      await announced('No results found');
    });

    it('announces the selected value after choosing an option', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);
      await user.click(screen.getByRole('option', { name: /vue/i }));

      await announced('Vue selected');
    });

    // 508: options are nested inside a role="group", so without an explicit
    // set size a screen reader announces "1 of 1" for every option. Each option
    // must carry its position and the total.
    it('gives each option an aria-posinset and aria-setsize for correct position', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);

      const opts = await screen.findAllByRole('option');
      expect(opts).toHaveLength(3);
      opts.forEach((opt, i) => {
        expect(opt).toHaveAttribute('aria-setsize', '3');
        expect(opt).toHaveAttribute('aria-posinset', String(i + 1));
      });
    });

    // Regression: options must not be wrapped in a role="group" — a lone group
    // makes some screen readers announce "1 of 1" (the group's position) on
    // every option, overriding the per-option position.
    it('does not wrap the options in a group', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      await openTrigger(user);

      await screen.findAllByRole('option');
      expect(screen.queryByRole('group')).toBeNull();
    });

    // The active option is controlled so navigation can be announced; guard that
    // this did not break selecting an option by keyboard (arrow to it + Enter).
    it('selects the highlighted option when Enter is pressed', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture />);
      const trigger = () => container.querySelector('button[data-component="autocomplete"]');

      await openTrigger(user);
      await user.keyboard('{ArrowDown}{ArrowDown}'); // React -> Vue
      await user.keyboard('{Enter}');

      await waitFor(() => expect(trigger()).toHaveTextContent('Vue'));
    });

    // 508 (audit #4): distinguish the committed selection from a merely
    // highlighted option, in both the announcement and the option's own name.
    it('announces the current selection when navigating onto the chosen option', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture initialValue="vue" />);
      await user.click(container.querySelector('button[data-component="autocomplete"]')!);

      await user.keyboard('{ArrowDown}'); // React (not chosen)
      await announced('React, selected');
      await user.keyboard('{ArrowDown}'); // Vue (the chosen value)
      await announced('Vue, selected, current selection');
    });

    it('exposes the chosen option in the list to assistive tech', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture initialValue="vue" />);
      await user.click(container.querySelector('button[data-component="autocomplete"]')!);

      expect(screen.getByRole('option', { name: 'Vue (current selection)' })).not.toBeNull();
      expect(screen.getByRole('option', { name: 'React' })).not.toBeNull();
    });
  });

  // 508 (audit #2, #3): combobox semantics on the trigger and a labeled search
  // field.
  describe('Combobox semantics', () => {
    it('marks the trigger as opening a listbox popup', () => {
      const { container } = render(<Fixture />);
      const trigger = container.querySelector('button[data-component="autocomplete"]');
      expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
    });

    it('opens the list when ArrowDown is pressed on the trigger', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture />);
      const trigger = container.querySelector<HTMLButtonElement>(
        'button[data-component="autocomplete"]',
      )!;
      trigger.focus();

      expect(screen.queryByPlaceholderText('Select a framework...')).toBeNull();
      await user.keyboard('{ArrowDown}');
      await waitFor(() =>
        expect(screen.getByPlaceholderText('Select a framework...')).toBeInTheDocument(),
      );
    });

    it('gives the search input a programmatic label, not just a placeholder', async () => {
      const user = userEvent.setup();
      const { container } = render(<Fixture />);
      await user.click(container.querySelector('button[data-component="autocomplete"]')!);

      expect(screen.getByPlaceholderText('Select a framework...')).toHaveAccessibleName(
        'Select a framework...',
      );
    });
  });

  describe('markup', () => {
    it('puts vero-autocomplete on its outer element, and className and ref on the trigger', () => {
      const ref = { current: null as HTMLButtonElement | null };
      const { container } = render(
        <Autocomplete
          ref={ref}
          aria-label="Framework"
          className="w-48"
          getOptionValue={o => o.value}
          options={options}
          value=""
          onChange={() => {}}
        />,
      );
      const outer = container.firstElementChild;
      const trigger = screen.getByRole('button', { name: /Framework/ });
      expect(outer).toHaveClass('vero-autocomplete', 'relative', 'w-full');
      expect(outer).not.toHaveClass('w-48');
      expect(outer).toContainElement(trigger);
      expect(trigger).not.toHaveClass('vero-autocomplete');
      expect(trigger).toHaveClass('w-48');
      expect(trigger).not.toHaveClass('w-full');
      expect(trigger).toHaveAttribute('data-component', 'autocomplete');
      expect(ref.current).toBe(trigger);
    });

    it('puts the Clear button and the chevron right after the trigger', () => {
      render(
        <Autocomplete
          aria-label="Framework"
          className="w-48"
          getOptionValue={o => o.value}
          options={options}
          value="vue"
          onChange={() => {}}
        />,
      );
      const trigger = screen.getByRole('button', { name: /Framework/ });
      const clear = screen.getByRole('button', { name: 'Clear' });
      expect(trigger.nextElementSibling).toBe(clear);
      expect(clear.nextElementSibling).toHaveClass('lucide-chevrons-up-down');
    });
  });

  describe('required', () => {
    const renderInForm = (value = '') =>
      render(
        <form aria-label="Signup">
          <Autocomplete
            required
            aria-label="Framework"
            getOptionLabel={o => o.label}
            getOptionValue={o => o.value}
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

    it('blocks the form again when the value is cleared', async () => {
      const user = userEvent.setup();
      const Controlled = () => {
        const [value, setValue] = useState('vue');
        return (
          <form aria-label="Signup">
            <Autocomplete
              required
              aria-label="Framework"
              getOptionLabel={o => o.label}
              getOptionValue={o => o.value}
              name="framework"
              options={options}
              value={value}
              onChange={setValue}
            />
          </form>
        );
      };
      render(<Controlled />);
      expect(form().checkValidity()).toBe(true);
      await user.click(screen.getByRole('button', { name: 'Clear' }));
      expect(form().checkValidity()).toBe(false);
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

    it('puts the input inside the outer element', () => {
      const { container } = renderInForm();
      const outer = container.querySelector('.vero-autocomplete')!;
      expect(outer.parentElement).toBe(form());
      expect(outer).toContainElement(valueInput());
      expect(outer).toHaveClass('relative');
    });

    it('keeps a plain hidden input when not required', () => {
      render(
        <Autocomplete
          getOptionValue={o => o.value}
          name="framework"
          options={options}
          value="vue"
          onChange={() => {}}
        />,
      );
      expect(valueInput()).toHaveAttribute('type', 'hidden');
      expect(valueInput()).toHaveValue('vue');
    });

    it('renders no input without a name or required', () => {
      const { container } = render(
        <Autocomplete
          getOptionValue={o => o.value}
          options={options}
          value=""
          onChange={() => {}}
        />,
      );
      expect(container.querySelector('input')).toBeNull();
    });

    it('has no violations when required', async () => {
      const { container } = renderInForm();
      expectNoViolations(await axe(container));
    });
  });

  describeScreenReaderNames(screenReaderNames);
});

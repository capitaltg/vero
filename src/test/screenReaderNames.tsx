import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

/** The value a screen reader reads for a control: a field's text, or a select's chosen option. */
const valueOf = (control: HTMLElement) =>
  control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement
    ? control.value
    : (control.textContent ?? '').trim();

/**
 * Matches `name` exactly, except that jsdom puts a space before a required field's asterisk
 * ("Email *") where Chromium doesn't ("Email*").
 */
const nameMatcher = (name: string) =>
  new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\\*$/, ' ?\\*')}$`);

/**
 * Checks each row of a component's "What screen readers hear" docs table: renders its
 * `example` and expects the control, the first element with `data-component` or the one
 * `control` selects, to have exactly its `name`. When the row has a `description` or
 * `value`, those are checked too, and a row with no `description` expects none.
 */
export const describeScreenReaderNames = (cases: ScreenReaderNameCase[]) =>
  describe('What screen readers hear (docs table)', () => {
    it.each(cases)('$when: "$name"', async c => {
      const { example, name, description, value, control } = c;
      const { container } = render(example);
      const element = container.querySelector<HTMLElement>(control ?? '[data-component]');
      expect(element).not.toBeNull();
      await waitFor(() => expect(element).toHaveAccessibleName(nameMatcher(name)));
      expect(element).toHaveAccessibleDescription(description ?? '');
      if (value !== undefined) expect(valueOf(element!)).toBe(value);
    });
  });

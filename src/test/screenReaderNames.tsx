import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

/** The value a screen reader reads for a control: a field's text, or a select's chosen option. */
const valueOf = (control: HTMLElement) =>
  control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement
    ? control.value
    : (control.textContent ?? '').trim();

/**
 * Checks each row of a component's "What screen readers hear" docs table: renders its
 * `example` and expects the control, the first element with `data-component` or the one
 * `control` selects, to have exactly its `name`, or its `jsdomName` where jsdom differs. When the row has a `description` or `value`,
 * those are checked too, and a row with no `description` expects none.
 */
export const describeScreenReaderNames = (cases: ScreenReaderNameCase[]) =>
  describe('What screen readers hear (docs table)', () => {
    it.each(cases)('$when: "$name"', async c => {
      const { example, name, jsdomName, description, value, control } = c;
      const { container } = render(example);
      const element = container.querySelector<HTMLElement>(control ?? '[data-component]');
      expect(element).not.toBeNull();
      await waitFor(() => expect(element).toHaveAccessibleName(jsdomName ?? name));
      expect(element).toHaveAccessibleDescription(description ?? '');
      if (value !== undefined) expect(valueOf(element!)).toBe(value);
    });
  });

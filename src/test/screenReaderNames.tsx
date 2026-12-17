import type { ScreenReaderNameCase } from '@/stories/docs/screenReaderNames';
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

/**
 * Checks each row of a component's "What screen readers hear" docs table: renders its
 * `example` and expects the control, the first element with `data-component`, to have
 * exactly its `name`.
 */
export const describeScreenReaderNames = (cases: ScreenReaderNameCase[]) =>
  describe('What screen readers hear (docs table)', () => {
    it.each(cases)('$when: "$name"', async ({ example, name }) => {
      const { container } = render(example);
      const control = container.querySelector<HTMLElement>('[data-component]');
      await waitFor(() => expect(control).toHaveAccessibleName(name));
    });
  });

import type { ReactElement } from 'react';

/**
 * One row of a component's "What screen readers hear" table: what's on the page, the markup
 * for it, and what the control is called. The docs page shows `when`, `name` and, when any row
 * has them, `description` and `value`, with DocsScreenReaderNames. The component's tests
 * render `example` and check its control against every field set, so the table can't drift
 * from the component.
 */
export interface ScreenReaderNameCase {
  when: string;
  /** The control's accessible name, as Chromium computes it. */
  name: string;
  /**
   * The name jsdom computes, when it differs from Chromium's, such as for a placeholder, which
   * jsdom ignores. The tests check this instead of `name`, and the table still shows `name`.
   */
  jsdomName?: string;
  /**
   * The control's accessible description, such as a FormItem's hint and error text, read after
   * the name. Leave it out when the control has none.
   */
  description?: string;
  /**
   * What's read as the control's value, such as the text in a field or the option chosen in a
   * select. Leave it out when nothing is read.
   */
  value?: string;
  example: ReactElement;
  /**
   * A CSS selector for the control, when it isn't the first element with `data-component`,
   * such as `'input'` or `'button'`.
   */
  control?: string;
}

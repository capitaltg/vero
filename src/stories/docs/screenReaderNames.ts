import type { ReactElement } from 'react';

/**
 * One row of a component's "What screen readers hear" table: what's on the page, the markup
 * for it, and the accessible name the control gets. The docs page shows `when` and `name`
 * with DocsScreenReaderNames, and the component's tests render `example` and check that its
 * control has exactly `name`, so the table can't drift from the component.
 */
export interface ScreenReaderNameCase {
  when: string;
  name: string;
  example: ReactElement;
}

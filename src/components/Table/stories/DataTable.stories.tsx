import type { Meta, StoryObj } from '@storybook/react';
import { DataTableColumnClasses } from '../demos/DataTableColumnClasses';
import sourceColumnClasses from '../demos/DataTableColumnClasses.tsx?raw';
import { DataTableColumnGroups } from '../demos/DataTableColumnGroups';
import sourceColumnGroups from '../demos/DataTableColumnGroups.tsx?raw';
import { DataTableDefault } from '../demos/DataTableDefault';
import sourceDefault from '../demos/DataTableDefault.tsx?raw';
import { DataTableEmpty } from '../demos/DataTableEmpty';
import sourceEmpty from '../demos/DataTableEmpty.tsx?raw';
import { DataTableRowBorders } from '../demos/DataTableRowBorders';
import sourceRowBorders from '../demos/DataTableRowBorders.tsx?raw';
import { DataTableRowGroups } from '../demos/DataTableRowGroups';
import sourceRowGroups from '../demos/DataTableRowGroups.tsx?raw';
import { DataTableRowGroupsStacked } from '../demos/DataTableRowGroupsStacked';
import sourceRowGroupsStacked from '../demos/DataTableRowGroupsStacked.tsx?raw';
import { DataTableScrollable } from '../demos/DataTableScrollable';
import sourceScrollable from '../demos/DataTableScrollable.tsx?raw';
import { DataTableSortable } from '../demos/DataTableSortable';
import sourceSortable from '../demos/DataTableSortable.tsx?raw';
import { DataTableStacked } from '../demos/DataTableStacked';
import sourceStacked from '../demos/DataTableStacked.tsx?raw';
import { DataTableStackedHeaders } from '../demos/DataTableStackedHeaders';
import sourceStackedHeaders from '../demos/DataTableStackedHeaders.tsx?raw';
import { DataTableStickyHeader } from '../demos/DataTableStickyHeader';
import sourceStickyHeader from '../demos/DataTableStickyHeader.tsx?raw';
import { people, personColumns, type Person } from '../demos/sampleData';
import { DataTable } from '../src/DataTable';
import type { DataTableBaseProps } from '../types';

const meta = {
  title: 'Data & Display/DataTable',
  component: DataTable,
  tags: ['autodocs', 'experimental'],
  parameters: {
    docs: {
      // No "On this page" list: this page only lists its stories, and its guide is on the
      // Table page.
      toc: false,
      description: {
        component:
          '⚠️ **Experimental** — exported for early feedback. The API may change, or this component ' +
          'may be removed, without a major version bump. Not yet recommended for ' +
          'production use; see the [Table plan](https://github.com/capitaltg/vero/blob/main/src/components/Table/PLAN.md) for status.\n\n' +
          'Config-driven table built on TanStack Table. Pass `data` and `columns` and it ' +
          'renders through the accessible `Table` primitives — with column grouping, row ' +
          'headers (`meta.isRowHeader`), sorting (`aria-sort` + live announcements), and ' +
          'scroll / stacked responsive behavior. The full guide for both components lives ' +
          'on the [Table docs page](?path=/docs/data-display-table--docs).',
      },
    },
  },
  // The stories below render self-contained demos; these satisfy the required
  // props on the shared meta type.
  args: { data: [], columns: [], caption: 'Team roster' },
  argTypes: {
    showCaption: { control: 'boolean' },
    enableSorting: { control: 'boolean', description: 'Enable column sorting.' },
    borders: { control: 'radio', options: ['all', 'inner', 'rows', 'columns', 'none'] },
    striped: { control: 'boolean' },
    density: { control: 'radio', options: ['compact', 'default', 'comfortable'] },
    responsive: { control: 'radio', options: ['scroll', 'stack', 'none'] },
    stackBreakpoint: { control: 'radio', options: ['sm', 'md', 'lg'] },
    stackedStyle: { control: 'radio', options: ['default', 'headers'] },
    stickyHeader: { control: 'boolean' },
  },
} satisfies Meta<typeof DataTable<Person>>;

export default meta;
type Story = StoryObj<typeof meta>;

// Static example stories show copy-pasteable source and don't consume args, so
// hide the (non-functional) controls panel on them. Use Playground to explore
// the props interactively.
const withSource = (code: string) => ({
  controls: { disable: true },
  docs: { source: { code, language: 'tsx' } },
});

/**
 * Interactive example — toggle `enableSorting`, `striped`, `borders`,
 * `density`, and `responsive` in the Controls panel to see them applied live.
 */
export const Playground: Story = {
  args: {
    caption: 'Team roster',
    showCaption: true,
    enableSorting: false,
    borders: 'rows',
    striped: false,
    density: 'default',
    responsive: 'scroll',
    stackBreakpoint: 'md',
    stackedStyle: 'default',
    stickyHeader: false,
  },
  // The controls only cover the shared props; the rows always come from the demo data.
  render: args => (
    <DataTable
      {...(args as DataTableBaseProps<Person>)}
      caption={args.caption ?? 'Team roster'}
      columns={personColumns}
      data={people}
    />
  ),
};

/** Pass `data` + `columns`; the `name` column is the row header. */
export const Default: Story = {
  render: () => <DataTableDefault />,
  parameters: withSource(sourceDefault),
};

/**
 * Sortable columns. Headers are buttons; the `<th>` carries `aria-sort` and
 * changes are announced to screen readers.
 */
export const Sortable: Story = {
  render: () => <DataTableSortable />,
  parameters: withSource(sourceSortable),
};

/**
 * Per-column classes: `meta.headerClassName` and `meta.cellClassName` style a
 * column's header and body cells, merged after Vero's own classes.
 */
export const ColumnClasses: Story = {
  render: () => <DataTableColumnClasses />,
  parameters: withSource(sourceColumnClasses),
};

/** Nested column definitions produce multi-level headers. */
export const ColumnGroups: Story = {
  render: () => <DataTableColumnGroups />,
  parameters: withSource(sourceColumnGroups),
};

/**
 * Rows in groups, from data that arrives already grouped (`{ groupId, items }`).
 * Each group is a `<tbody>` opened by a full-width `<th scope="rowgroup">`
 * heading; `renderGroupHeading` decides what the heading shows. Sorting sorts
 * the rows within each group.
 */
export const RowGroups: Story = {
  render: () => <DataTableRowGroups />,
  parameters: withSource(sourceRowGroups),
};

/**
 * Grouped rows in stacked mode: each heading becomes a full-width bar above
 * its group's cards. Resize the preview narrow to see it reflow.
 */
export const RowGroupsStacked: Story = {
  render: () => <DataTableRowGroupsStacked />,
  parameters: {
    ...withSource(sourceRowGroupsStacked),
    viewport: { defaultViewport: 'mobile2' },
  },
};

/**
 * `borders="rows"` on grouped rows: a heavier rule under the headers, a light
 * line under each row, and room above each group's heading.
 */
export const RowBorders: Story = {
  render: () => <DataTableRowBorders />,
  parameters: withSource(sourceRowBorders),
};

/**
 * Scrollable (default) responsive mode: a keyboard-focusable, labeled scroll
 * region appears when the table overflows its container.
 */
export const Scrollable: Story = {
  render: () => <DataTableScrollable />,
  parameters: withSource(sourceScrollable),
};

/**
 * Stacked responsive mode (USWDS `usa-table--stacked`): rows become labeled
 * cards below the breakpoint, with each cell's column header rendered above its
 * value. `DataTable` derives those labels from the column definitions, so this
 * works with no extra markup. Resize the preview narrow to see it reflow.
 */
export const Stacked: Story = {
  render: () => <DataTableStacked />,
  parameters: { ...withSource(sourceStacked), viewport: { defaultViewport: 'mobile2' } },
};

/**
 * Stacked with card headings (USWDS `usa-table--stacked-header`): the first
 * cell of each row becomes the card's heading instead of a labeled field.
 */
export const StackedHeaders: Story = {
  render: () => <DataTableStackedHeaders />,
  parameters: {
    ...withSource(sourceStackedHeaders),
    viewport: { defaultViewport: 'mobile2' },
  },
};

/**
 * `stickyHeader` keeps the column headers in view while the rows scroll. It
 * needs a scrolling ancestor — the page, or a height-constrained container as
 * shown here.
 */
export const StickyHeader: Story = {
  render: () => <DataTableStickyHeader />,
  parameters: withSource(sourceStickyHeader),
};

/** Empty state shown when there are no rows. */
export const Empty: Story = {
  render: () => <DataTableEmpty />,
  parameters: withSource(sourceEmpty),
};

import type { Meta, StoryObj } from '@storybook/react';
import { DataTableColumnClasses } from '../demos/DataTableColumnClasses';
import sourceColumnClasses from '../demos/DataTableColumnClasses.tsx?raw';
import { DataTableColumnGroups } from '../demos/DataTableColumnGroups';
import sourceColumnGroups from '../demos/DataTableColumnGroups.tsx?raw';
import { DataTableDefault } from '../demos/DataTableDefault';
import sourceDefault from '../demos/DataTableDefault.tsx?raw';
import { DataTableEmpty } from '../demos/DataTableEmpty';
import sourceEmpty from '../demos/DataTableEmpty.tsx?raw';
import { DataTableEmptyValues } from '../demos/DataTableEmptyValues';
import sourceEmptyValues from '../demos/DataTableEmptyValues.tsx?raw';
import { DataTableGroupHeadingClasses } from '../demos/DataTableGroupHeadingClasses';
import sourceGroupHeadingClasses from '../demos/DataTableGroupHeadingClasses.tsx?raw';
import { DataTableRowGroups } from '../demos/DataTableRowGroups';
import sourceRowGroups from '../demos/DataTableRowGroups.tsx?raw';
import { DataTableRowGroupsStacked } from '../demos/DataTableRowGroupsStacked';
import sourceRowGroupsStacked from '../demos/DataTableRowGroupsStacked.tsx?raw';
import { DataTableRowClasses } from '../demos/DataTableRowClasses';
import sourceRowClasses from '../demos/DataTableRowClasses.tsx?raw';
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
  tags: ['experimental'],
  parameters: {
    docs: {
      description: {
        component:
          '⚠️ **Experimental** — exported for early feedback. The API may change, or this ' +
          'component may be removed, without a major version bump. It is tagged ' +
          '`@experimental`, and the first table to mount logs a one-time warning in ' +
          'development builds. See the ' +
          '[Table plan](https://github.com/capitaltg/vero/blob/main/src/components/Table/PLAN.md) ' +
          'for status.\n\n' +
          'A table built from your data. Pass `data` (or `groups`) and TanStack Table ' +
          '`columns`, and it renders an accessible table styled after the ' +
          '[USWDS table](https://designsystem.digital.gov/components/table/), with sorting, ' +
          'grouped headers, row groups, row headers, an empty state and both responsive modes. ' +
          'It renders through the [Table](?path=/docs/data-display-table--docs) primitives; ' +
          'compose those yourself when the content is static or bespoke.',
      },
    },
  },
  // The examples render self-contained demos; these satisfy the required props on the
  // shared meta type.
  args: { data: [], columns: [], caption: 'Team roster' },
  argTypes: {
    showCaption: { control: 'boolean' },
    enableSorting: { control: 'boolean' },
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

// The examples show copy-pasteable source and don't use args, so their controls panel is
// hidden. Use Try it to explore the props.
const withSource = (code: string) => ({
  controls: { disable: true },
  docs: { source: { code, language: 'tsx' } },
});

/**
 * Use the controls to try each option. The docs page shows it under "Try it"; keep it the
 * first story, since the Examples section skips the first one.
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

/**
 * Pass `data` and `columns`. Mark the column that identifies each row with
 * `meta: { isRowHeader: true }`, so its cells are row headers, and right-align numbers with
 * `meta: { align: 'right' }`. Format values in the column's `cell` renderer. Type the columns
 * as `DataTableColumnDef<T>[]` to get checking on `meta`.
 */
export const Default: Story = {
  render: () => <DataTableDefault />,
  parameters: withSource(sourceDefault),
};

/**
 * `enableSorting` makes each header a button. Each click cycles through ascending,
 * descending and unsorted; text columns start ascending and number columns descending. The
 * header carries `aria-sort`, and each change is announced, such as "Sorted by Role,
 * ascending". Pass `initialSorting` for a starting sort, or `sorting` and `onSortingChange`
 * to control it. A column opts out with `enableSorting: false`.
 */
export const Sortable: Story = {
  render: () => <DataTableSortable />,
  parameters: withSource(sourceSortable),
};

/**
 * Nest `columns` to group headers under a shared heading. Spanning headers get
 * `scope="colgroup"` and the right `colSpan`, and every cell lists all the headers that apply
 * to it in its `headers` attribute. When the table stacks, a card shows only the leaf header,
 * so set `meta.stackedLabel` to include the group, such as "Q1 revenue".
 */
export const ColumnGroups: Story = {
  render: () => <DataTableColumnGroups />,
  parameters: withSource(sourceColumnGroups),
};

/**
 * Pass `groups` instead of `data` to show rows under group headings. The groups can be in
 * whatever shape your API returns, here `{ groupId, items }`: `getGroupRows` says where each
 * group's rows are, `renderGroupHeading` renders its heading with any content, and
 * `getGroupId` gives it a stable key. Each group is a `<tbody>` opened by a full-width
 * `<th scope="rowgroup">`, which heads its rows for assistive technology. Groups keep the
 * order you pass, sorting sorts rows within each group, and a group with no rows still shows
 * its heading. Groups don't collapse, and there are no group totals yet.
 */
export const RowGroups: Story = {
  render: () => <DataTableRowGroups />,
  parameters: withSource(sourceRowGroups),
};

/**
 * Row groups in a stacked table: each heading becomes a full-width bar above its group's
 * cards. Resize the preview narrower than 768px to see it reflow.
 */
export const RowGroupsStacked: Story = {
  render: () => <DataTableRowGroupsStacked />,
  parameters: {
    ...withSource(sourceRowGroupsStacked),
    viewport: { defaultViewport: 'mobile2' },
  },
};

/**
 * The default, `responsive="scroll"`. When the table is wider than its container, it
 * scrolls sideways, and the wrapper becomes a focusable, named region so keyboard users can
 * scroll it with the arrow keys. A table that fits adds no tab stop. Text in cells wraps; add
 * `whitespace-nowrap` to columns that shouldn't, or to the table's `className` to keep every
 * row on one line. On a table that also stacks, scope it to the breakpoint, such as
 * `md:whitespace-nowrap`.
 */
export const Scrollable: Story = {
  render: () => <DataTableScrollable />,
  parameters: withSource(sourceScrollable),
};

/**
 * `responsive="stack"` turns each row into a card below `stackBreakpoint`: `sm` (640px),
 * `md` (768px, the default) or `lg` (1024px). Each value gets its column header as a label,
 * filled in from the columns, or from `meta.stackedLabel` when the header is JSX or too
 * long. The header row is hidden while stacked, so sorting isn't available. Use it for
 * directories and record-style data, and keep `scroll` for wide numeric tables. Resize the
 * preview narrower than 768px to see it reflow.
 */
export const Stacked: Story = {
  render: () => <DataTableStacked />,
  parameters: { ...withSource(sourceStacked), viewport: { defaultViewport: 'mobile2' } },
};

/**
 * `stackedStyle="headers"` makes the first cell of each row the card's heading instead of a
 * labelled field. Use it when the first column identifies the record, such as a name.
 */
export const StackedHeaders: Story = {
  render: () => <DataTableStackedHeaders />,
  parameters: {
    ...withSource(sourceStackedHeaders),
    viewport: { defaultViewport: 'mobile2' },
  },
};

/**
 * `stickyHeader` keeps the column headers in view while the rows scroll. It needs a
 * scrolling ancestor: the page, or a container with a fixed height, as here. Pair it with
 * `responsive="none"`, so the scroll wrapper doesn't become the sticky container. USWDS
 * advises against combining a sticky header with a scrolling or stacked table. The pinned
 * header uses the page background; on a container with a different background, match it
 * with `meta.headerClassName`.
 */
export const StickyHeader: Story = {
  render: () => <DataTableStickyHeader />,
  parameters: withSource(sourceStickyHeader),
};

/**
 * `rowClassName` adds classes to the body rows, after Vero's own: a string for every row, or
 * a function that gets the row's data and its index in `data`, as here, where it shades
 * everyone in Hampton. The classes follow the row when it's sorted. Don't rely on color alone: show the reason in a
 * column too, as Location does here. Cell backgrounds paint over the row's, so avoid pairing
 * a row background with `striped`, which hides it on every other row.
 */
export const RowClasses: Story = {
  render: () => <DataTableRowClasses />,
  parameters: withSource(sourceRowClasses),
};

/**
 * `meta.headerClassName` and `meta.cellClassName` add classes to a column's header and body
 * cells, after Vero's own. They style the cell itself, so a background fills it edge to
 * edge, which styling the `header` or `cell` content can't do. `cellClassName` also
 * takes a function that gets the row's data and its index in `data`. Here they shade the name
 * column and color salaries over $140,000.
 */
export const ColumnClasses: Story = {
  render: () => <DataTableColumnClasses />,
  parameters: withSource(sourceColumnClasses),
};

/**
 * `groupHeadingClassName` adds classes to each group's heading cell, after Vero's own. The
 * cell spans every column, so a background fills the whole row, which styling the content of
 * `renderGroupHeading` can't do. Pass a function to style groups individually, such as
 * `group => (group.groupId === 101 ? 'bg-muted' : undefined)`. It also gets the group's index
 * in `groups`.
 */
export const GroupHeadingClasses: Story = {
  render: () => <DataTableGroupHeadingClasses />,
  parameters: withSource(sourceGroupHeadingClasses),
};

/** With no rows, the table shows `emptyState` in place of them: "No data available" unless you pass your own. */
export const Empty: Story = {
  render: () => <DataTableEmpty />,
  parameters: withSource(sourceEmpty),
};

/**
 * A missing value renders as an empty cell. To show a placeholder, return one from the
 * column's `cell` renderer, as this example's `orEmpty` helper does: a dash for sighted users
 * and visually hidden text for screen readers. Check for `null`, `undefined` and `''` only,
 * so a real `0` still shows. Don't put `aria-label` on a plain `<span>`; screen readers may
 * not announce it.
 */
export const EmptyValues: Story = {
  render: () => <DataTableEmptyValues />,
  parameters: withSource(sourceEmptyValues),
};

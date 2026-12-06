import type { Meta, StoryObj } from '@storybook/react';
import { TableAllBorders } from '../demos/TableAllBorders';
import sourceAllBorders from '../demos/TableAllBorders.tsx?raw';
import { TableColumnBorders } from '../demos/TableColumnBorders';
import sourceColumnBorders from '../demos/TableColumnBorders.tsx?raw';
import { TableComfortable } from '../demos/TableComfortable';
import sourceComfortable from '../demos/TableComfortable.tsx?raw';
import { TableCompact } from '../demos/TableCompact';
import sourceCompact from '../demos/TableCompact.tsx?raw';
import { TableInnerBorders } from '../demos/TableInnerBorders';
import sourceInnerBorders from '../demos/TableInnerBorders.tsx?raw';
import { TableNoBorders } from '../demos/TableNoBorders';
import sourceNoBorders from '../demos/TableNoBorders.tsx?raw';
import { TableStriped } from '../demos/TableStriped';
import sourceStriped from '../demos/TableStriped.tsx?raw';
import { TableColumnGroups } from '../demos/TableColumnGroups';
import sourceColumnGroups from '../demos/TableColumnGroups.tsx?raw';
import { TableBasic } from '../demos/TableBasic';
import sourcePrimitive from '../demos/TableBasic.tsx?raw';
import { TableRowGroups } from '../demos/TableRowGroups';
import sourceRowGroups from '../demos/TableRowGroups.tsx?raw';
import { TableStacked } from '../demos/TableStacked';
import sourceStacked from '../demos/TableStacked.tsx?raw';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../src/Table';

const meta = {
  title: 'Data & Display/Table',
  tags: ['experimental'],
  component: Table,
  parameters: {
    docs: {
      description: {
        component:
          '⚠️ **Experimental** — exported for early feedback. The API may change, or these ' +
          'components may be removed, without a major version bump. Each export is tagged ' +
          '`@experimental`, and the first table to mount logs a one-time warning in ' +
          'development builds. See the ' +
          '[Table plan](https://github.com/capitaltg/vero/blob/main/src/components/Table/PLAN.md) ' +
          'for status.\n\n' +
          'An accessible table styled after the ' +
          '[USWDS table](https://designsystem.digital.gov/components/table/), composed from ' +
          'parts that wrap the native elements: `Table`, `TableCaption`, `TableHeader`, ' +
          '`TableBody`, `TableRowGroupHeader`, `TableFooter`, `TableRow`, `TableHead` and ' +
          '`TableCell`. Use it when the content is static or bespoke and reads more clearly as ' +
          'markup. When you have rows of data and a column definition, use ' +
          '[DataTable](?path=/docs/data-display-datatable--docs), which renders through these ' +
          "parts and adds sorting, grouping and headers for you. Don't mix the two in one " +
          'table.',
      },
    },
  },
  argTypes: {
    showCaption: { control: 'boolean' },
    borders: {
      control: 'radio',
      options: ['all', 'inner', 'rows', 'columns', 'none'],
    },
    striped: { control: 'boolean' },
    density: {
      control: 'radio',
      options: ['compact', 'default', 'comfortable'],
    },
    responsive: {
      control: 'radio',
      options: ['scroll', 'stack', 'none'],
    },
    stackBreakpoint: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    stackedStyle: {
      control: 'radio',
      options: ['default', 'headers'],
    },
    stickyHeader: { control: 'boolean' },
  },
} satisfies Meta<typeof Table>;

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
    borders: 'rows',
    striped: false,
    density: 'default',
    responsive: 'none',
    showCaption: true,
  },
  render: args => (
    <Table {...args} caption="Fruit inventory">
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Fruit</TableHead>
          <TableHead className="text-right" scope="col">
            Qty
          </TableHead>
          <TableHead className="text-right" scope="col">
            Price
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Apples</TableHead>
          <TableCell className="text-right">12</TableCell>
          <TableCell className="text-right">$0.50</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Bananas</TableHead>
          <TableCell className="text-right">8</TableCell>
          <TableCell className="text-right">$0.25</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Cherries</TableHead>
          <TableCell className="text-right">30</TableCell>
          <TableCell className="text-right">$0.10</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

/**
 * Compose the parts as you would the native elements. A `TableHead` in the header row gets
 * `scope="col"`, and one in a body row gets `scope="row"`, so make the cell that identifies
 * each row a `TableHead`. `caption` names the table; it's visually hidden unless you pass
 * `showCaption`. Compose a `TableCaption` instead when the caption needs its own markup.
 */
export const Default: Story = {
  render: () => <TableBasic />,
  parameters: withSource(sourcePrimitive),
};

/**
 * `borders="all"` draws a line around every cell, as USWDS draws a table by default. Use it
 * where an app must match USWDS's default table.
 */
export const AllBorders: Story = {
  render: () => <TableAllBorders />,
  parameters: withSource(sourceAllBorders),
};

/**
 * `borders="inner"` draws lines between rows and columns, but no outer edge. Use it for a
 * table inside a card, panel or dialog that draws its own edge, so the table doesn't add a
 * second one.
 */
export const InnerBorders: Story = {
  render: () => <TableInnerBorders />,
  parameters: withSource(sourceInnerBorders),
};

/** `borders="columns"` draws lines between columns only. */
export const ColumnBorders: Story = {
  render: () => <TableColumnBorders />,
  parameters: withSource(sourceColumnBorders),
};

/**
 * `borders="none"` draws no lines. Pair it with `striped`, as here, to keep long rows easy
 * to follow.
 */
export const NoBorders: Story = {
  render: () => <TableNoBorders />,
  parameters: withSource(sourceNoBorders),
};

/**
 * `striped` shades every other row, which helps people follow wide rows. It works with any
 * `borders`. In a table with row groups, each group starts unstriped.
 */
export const Striped: Story = {
  render: () => <TableStriped />,
  parameters: withSource(sourceStriped),
};

/**
 * `density="compact"` uses tighter padding and 14px text, for rows about 28px tall. Use it
 * for dense data people scan, and avoid it in stacked tables.
 */
export const Compact: Story = {
  render: () => <TableCompact />,
  parameters: withSource(sourceCompact),
};

/**
 * `density="comfortable"` adds padding for rows about 56px tall, compared with about 40px by
 * default. Use it for tables people tap on, or that show a few rows of key data.
 */
export const Comfortable: Story = {
  render: () => <TableComfortable />,
  parameters: withSource(sourceComfortable),
};

/**
 * Give a header a `colSpan` to group the columns under it; a `TableHead` with a `colSpan`
 * gets `scope="colgroup"`. Unlike `DataTable`, the parts don't add `id` and `headers`, so for
 * complex tables give each header an `id` and each cell a `headers` list yourself, or use
 * `DataTable`.
 */
export const ColumnGroups: Story = {
  render: () => <TableColumnGroups />,
  parameters: withSource(sourceColumnGroups),
};

/**
 * Use one `TableBody` per group, and open each with a `TableRowGroupHeader`: a full-width
 * `<th scope="rowgroup">` that heads the group's rows for assistive technology. Give it the
 * table's column count as `colSpan`. Its content can be anything.
 */
export const RowGroupSections: Story = {
  render: () => <TableRowGroups />,
  parameters: withSource(sourceRowGroups),
};

/**
 * `responsive="stack"` turns each row into a card below `stackBreakpoint`: `sm` (640px),
 * `md` (768px, the default) or `lg` (1024px). Give each body cell a `label`, usually its
 * column header, to show above its value; it renders only while stacked, and can hold any
 * content. Add `stackedStyle="headers"` to make each row's first cell the card's heading. The
 * header row is hidden while stacked. Resize the preview narrower than 768px to see it
 * reflow.
 */
export const Stacked: Story = {
  render: () => <TableStacked />,
  parameters: { ...withSource(sourceStacked), viewport: { defaultViewport: 'mobile2' } },
};

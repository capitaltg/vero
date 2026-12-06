import type { Meta, StoryObj } from '@storybook/react';
import { TableColumnGroups } from '../demos/TableColumnGroups';
import sourceColumnGroups from '../demos/TableColumnGroups.tsx?raw';
import { TableBasic } from '../demos/TableBasic';
import sourcePrimitive from '../demos/TableBasic.tsx?raw';
import { TableRowGroups } from '../demos/TableRowGroups';
import sourceRowGroups from '../demos/TableRowGroups.tsx?raw';
import { TableStacked } from '../demos/TableStacked';
import sourceStacked from '../demos/TableStacked.tsx?raw';
import { TableStyleVariants } from '../demos/TableStyleVariants';
import sourceStyleVariants from '../demos/TableStyleVariants.tsx?raw';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../src/Table';

const meta = {
  title: 'Data & Display/Table',
  tags: ['experimental'],
  component: Table,
  parameters: {
    docs: {
      description: {
        component:
          '⚠️ **Experimental** — exported for early feedback. The API may change, or these components ' +
          'may be removed, without a major version bump. Not yet recommended for ' +
          'production use; see the [Table plan](https://github.com/capitaltg/vero/blob/main/src/components/Table/PLAN.md) for status.\n\n' +
          'Accessible, USWDS-styled table primitives. Compose `Table` with `TableCaption`, ' +
          '`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, and `TableCell` ' +
          'for small or bespoke tables. For data-driven tables, see `DataTable`, which renders ' +
          'through these same primitives.',
      },
    },
  },
  argTypes: {
    borders: {
      control: 'radio',
      options: ['all', 'inner', 'rows', 'columns', 'none'],
    },
    accent: { control: 'boolean' },
    striped: { control: 'boolean' },
    density: {
      control: 'radio',
      options: ['default', 'compact'],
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

// Static example stories show copy-pasteable source and don't consume args, so
// hide the (non-functional) controls panel on them. Use Playground to explore
// the props interactively.
const withSource = (code: string) => ({
  controls: { disable: true },
  docs: { source: { code, language: 'tsx' } },
});

/**
 * Interactive example — change `borders`, `accent`, `striped`, `density`, and
 * `responsive` in the Controls panel to see them applied live.
 */
export const Playground: Story = {
  args: {
    borders: 'all',
    accent: false,
    striped: false,
    density: 'default',
    responsive: 'none',
  },
  render: args => (
    <Table {...args} aria-label="Fruit inventory">
      <TableCaption>Fruit inventory</TableCaption>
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
 * A basic table composed from the primitives, with a `<caption>`, column
 * headers (`scope="col"`), and a row header per row (`scope="row"`).
 */
export const Default: Story = {
  render: () => <TableBasic />,
  parameters: withSource(sourcePrimitive),
};

/**
 * Multi-level column headers using `colSpan` + `scope="colgroup"` for the group
 * headers and `scope="col"` for the leaf headers.
 */
export const ColumnGroups: Story = {
  render: () => <TableColumnGroups />,
  parameters: withSource(sourceColumnGroups),
};

/**
 * Row groups: multiple `<TableBody>` blocks, each opened by a
 * `TableRowGroupHeader` (a full-width `<th scope="rowgroup">`).
 */
export const RowGroupSections: Story = {
  render: () => <TableRowGroups />,
  parameters: withSource(sourceRowGroups),
};

/**
 * The `borders`, `accent`, `striped`, and `density` style
 * options.
 */
export const StyleVariants: Story = {
  render: () => <TableStyleVariants />,
  parameters: withSource(sourceStyleVariants),
};

/**
 * Stacked (card) mode with the primitives — the USWDS `usa-table--stacked`
 * variant. Set `responsive="stack"` and give each body cell a `label` (usually
 * its column header); below the breakpoint each row becomes a card with the
 * label above every value. Add `stackedStyle="headers"` to promote each row's
 * first cell to the card's heading.
 */
export const Stacked: Story = {
  render: () => <TableStacked />,
  parameters: { ...withSource(sourceStacked), viewport: { defaultViewport: 'mobile2' } },
};

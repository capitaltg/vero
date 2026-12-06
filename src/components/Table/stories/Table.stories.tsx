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
 * `borders` sets which lines the table draws. `rows`, the default, draws a line under the
 * headers and each row, like USWDS's borderless table. `all` draws a line around every cell,
 * like USWDS's default table. `inner` drops the outer edge, for a table inside a card or
 * panel that draws its own. `columns` draws lines between columns, and `none` draws none;
 * pair it with `striped`. `density` sets the padding and text size: `compact` (14px text,
 * rows about 28px), `default` (16px, about 40px) or `comfortable` (16px, about 56px).
 */
export const StyleVariants: Story = {
  render: () => <TableStyleVariants />,
  parameters: withSource(sourceStyleVariants),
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

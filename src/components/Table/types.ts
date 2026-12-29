import type {
  ColumnDef,
  ColumnMeta,
  OnChangeFn,
  RowData,
  SortingState,
} from '@tanstack/react-table';
import type {
  HTMLAttributes,
  ReactNode,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from 'react';

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * Extra per-column configuration understood by {@link DataTable}, set on a
 * column via `meta`, e.g. `{ meta: { isRowHeader: true } }`.
 *
 * Vero deliberately does not augment TanStack Table's global `ColumnMeta`
 * interface: that would add these fields to every app that imports Vero and
 * break apps that define their own `ColumnMeta` fields with the same names.
 * Type your columns as {@link DataTableColumnDef} instead. To get these fields
 * on `ColumnMeta` everywhere (for example with `createColumnHelper`), opt in
 * from your own app:
 *
 * ```ts
 * declare module '@tanstack/react-table' {
 *   interface ColumnMeta<TData extends RowData, TValue> extends DataTableColumnMeta<TData> {}
 * }
 * ```
 */
// `any` by default, so `DataTableColumnMeta` without a row type accepts any
// column's `cellClassName` function.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface DataTableColumnMeta<TData = any> {
  /**
   * When true, this column's cells render as `<th scope="row">` instead of
   * `<td>`, making them row headers for assistive technology. Designate
   * exactly one column per table as the row header for the best experience.
   */
  isRowHeader?: boolean;
  /**
   * Horizontal alignment of the column's header and cells.
   * @default 'left'
   */
  align?: 'left' | 'center' | 'right';
  /**
   * Label shown above this column's cells when the table is stacked (card)
   * mode. Defaults to the column's header text when it is a plain string,
   * otherwise the column id. When the header is JSX, set this to its text: sort
   * announcements use it too.
   */
  stackedLabel?: string;
  /**
   * Classes for this column's header cell, merged after Vero's own (so they win
   * where two conflict). On a column group, they apply to the group's header.
   */
  headerClassName?: string;
  /**
   * Classes for each of this column's body cells, merged after Vero's own (so
   * they win where two conflict). Applies to row headers too. Pass a function to
   * style cells by their row's data, e.g.
   * `person => (person.balance < 0 ? 'text-destructive' : undefined)`. Its
   * `index` is the row's position in `data`, as in `rowClassName`.
   */
  cellClassName?: string | ((row: TData, index: number) => string | undefined);
}

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * A TanStack Table `ColumnDef` whose `meta` also accepts
 * {@link DataTableColumnMeta}. Type your column array with it to get
 * autocomplete and typo checking on the `DataTable` options:
 *
 * ```ts
 * const columns: DataTableColumnDef<Person>[] = [
 *   { accessorKey: 'name', header: 'Name', meta: { isRowHeader: true } },
 * ];
 * ```
 *
 * Plain `ColumnDef` arrays (and `createColumnHelper` output) are accepted too.
 */
export type DataTableColumnDef<TData extends RowData, TValue = unknown> = TData extends unknown
  ? // Distributes over TanStack's `ColumnDef` union, so accessor, display and
    // group columns keep their own shapes.
    WithDataTableMeta<ColumnDef<TData, TValue>, TData, TValue>
  : never;

/** Replaces a column variant's `meta` (and a group's `columns`) with Vero's. */
type WithDataTableMeta<TDef, TData extends RowData, TValue> = TDef extends unknown
  ? Omit<TDef, 'meta' | 'columns'> & {
      // Vero's options win over same-named fields an app adds to `ColumnMeta`,
      // while the app's other fields stay available.
      meta?: Omit<ColumnMeta<TData, TValue>, keyof DataTableColumnMeta> &
        DataTableColumnMeta<TData>;
    } & (TDef extends { columns?: unknown }
        ? // `any`, as TanStack's own group columns use: each child has its own
          // value type, and `unknown` would reject them.
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          { columns?: DataTableColumnDef<TData, any>[] }
        : unknown)
  : never;

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * Responsive behavior for a table on narrow viewports.
 */
export type TableResponsive = 'scroll' | 'stack' | 'none';

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * Breakpoint at which a stacked table returns to a normal grid layout.
 */
export type TableStackBreakpoint = 'sm' | 'md' | 'lg';

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * How a stacked (card) table presents each card, mirroring the USWDS
 * `usa-table--stacked` / `usa-table--stacked-header` variants.
 * - `default`: every cell is labelled with its column header.
 * - `headers`: the first cell of each card becomes the card's heading and
 *   drops its own label.
 */
export type TableStackedStyle = 'default' | 'headers';

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * Which lines a table draws.
 * - `all`: a line around every cell, as USWDS draws a table by default.
 * - `inner`: lines between rows and columns, but no outer edge. For a table
 *   inside a container that draws its own edge.
 * - `rows` (default): a line under the headers and under each row (USWDS
 *   `usa-table--borderless`).
 * - `columns`: lines between columns only.
 * - `none`: no lines.
 */
export type TableBorders = 'all' | 'inner' | 'rows' | 'columns' | 'none';

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * The styling props `Table` and `DataTable` share.
 */
export interface TableStyleProps {
  /** Which lines the table draws. See {@link TableBorders}. Defaults to `rows`. */
  borders?: TableBorders | null;
  /** Shades every other body row. Defaults to `false`. */
  striped?: boolean | null;
  /**
   * The cell padding and text size: `compact` (14px text, rows about 28px), `default` (16px
   * text, about 40px) or `comfortable` (16px text, about 56px). Defaults to `default`.
   */
  density?: 'compact' | 'default' | 'comfortable' | null;
  /**
   * Pins the header row to the top of the scrolling area while the rows scroll past it. It needs
   * a scrolling ancestor: the page, or a container with a fixed height. Pair it with
   * `responsive="none"`, so the scroll wrapper doesn't become the sticky container. The pinned
   * header uses the page background. Defaults to `false`.
   */
  stickyHeader?: boolean | null;
}

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 */
export interface TableProps
  extends Omit<TableHTMLAttributes<HTMLTableElement>, 'aria-label' | 'aria-labelledby'>,
    TableStyleProps {
  /**
   * How the table adapts to narrow viewports.
   * - `scroll` (default): wrap the table in a horizontal scroll region. It
   *   becomes focusable and named only when the table overflows.
   * - `stack`: below `stackBreakpoint`, each row becomes a card with every
   *   value labelled. The header row is hidden, so sorting isn't available.
   * - `none`: no responsive treatment.
   * @default 'scroll'
   */
  responsive?: TableResponsive;
  /**
   * The width below which a `stack` table becomes cards: `sm` (640px), `md`
   * (768px) or `lg` (1024px).
   * @default 'md'
   */
  stackBreakpoint?: TableStackBreakpoint;
  /**
   * How each card is presented when the table is stacked. `headers` promotes
   * the first cell of every row to the card's heading (USWDS
   * `usa-table--stacked-header`). Ignored unless `responsive="stack"`.
   * @default 'default'
   */
  stackedStyle?: TableStackedStyle;
  /**
   * The table's `<caption>` and accessible name. A convenience for the common
   * case; compose `TableCaption` yourself when the caption needs its own
   * markup or has to sit somewhere specific.
   */
  caption?: ReactNode;
  /**
   * Shows `caption` on screen. By default the caption is visually hidden but
   * still names the table for screen readers.
   * @default false
   */
  showCaption?: boolean;
  /**
   * The table's accessible name when there's no visible title. Also names the
   * scroll region, so pass it alongside a JSX `caption`.
   */
  'aria-label'?: string;
  /**
   * The id of a visible heading that titles the table. The best way to name a
   * table that has one.
   */
  'aria-labelledby'?: string;
}

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 */
export type TableCaptionProps = HTMLAttributes<HTMLTableCaptionElement> & {
  /**
   * Shows the caption on screen. By default it is visually hidden but still
   * names the table for assistive technology.
   * @default false
   */
  visible?: boolean;
};

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 */
export type TableSectionProps = HTMLAttributes<HTMLTableSectionElement>;

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 */
export type TableRowProps = HTMLAttributes<HTMLTableRowElement>;

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 */
export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /**
   * The header's scope. Use `col` for column headers, `row` for row headers,
   * and `colgroup`/`rowgroup` for headers that span a group. Defaults from
   * where the header sits: `col` in `TableHeader` (`colgroup` when it spans
   * more than one column), and `row` in `TableBody` and `TableFooter`.
   */
  scope?: 'col' | 'row' | 'colgroup' | 'rowgroup';
  /**
   * Label shown above this cell's value when the table is stacked — normally
   * its column header. Only used for row headers in the body (`scope="row"`);
   * rendered only while the table is stacked and below its breakpoint.
   */
  label?: ReactNode;
}

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 */
export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /**
   * Label shown above this cell's value when the table is stacked — normally
   * its column header. Rendered only while the table is stacked and below its
   * breakpoint. `DataTable` fills it in from the column definitions.
   */
  label?: ReactNode;
}

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 */
export interface TableRowGroupHeaderProps
  extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'scope' | 'colSpan'> {
  /**
   * How many columns the heading spans: the table's number of leaf columns, so
   * it runs the full width. `DataTable` fills this in for you.
   */
  colSpan: number;
}

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * The props shared by every `DataTable`, whether it takes flat `data` or
 * `groups`.
 */
export interface DataTableBaseProps<TData> extends TableStyleProps {
  /**
   * TanStack Table column definitions. Nest `columns` for grouped headers. Vero
   * reads these options from each column's `meta`: `isRowHeader` (render the
   * column's cells as row headers; mark one column), `align`
   * (`left` | `center` | `right`), `stackedLabel` (the label on stacked cards,
   * when the header is JSX or too long), and `headerClassName` /
   * `cellClassName` (classes on the cells themselves; on a column group,
   * `headerClassName` styles the group's header). Type the array as
   * {@link DataTableColumnDef} to get checking on `meta`; plain `ColumnDef`
   * arrays and `createColumnHelper` output work too.
   */
  // `any` is what TanStack recommends for a column array: each column has its
  // own value type, and `unknown` would reject typed (e.g. helper) columns.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: DataTableColumnDef<TData, any>[];
  /**
   * The table's `<caption>` and accessible name. Pass this, `aria-labelledby`
   * or `aria-label`: the types require at least one.
   */
  caption?: ReactNode;
  /**
   * Shows the caption on screen. By default it is visually hidden but still
   * names the table for screen readers.
   * @default false
   */
  showCaption?: boolean;
  /**
   * The table's accessible name when there's no visible title. Also names the
   * scroll region, so pass it alongside a JSX `caption`.
   */
  'aria-label'?: string;
  /**
   * The id of a visible heading that titles the table. The best way to name a
   * table that has one.
   */
  'aria-labelledby'?: string;
  /**
   * Turns on column sorting. Each header becomes a button that cycles through
   * ascending, descending and unsorted; text columns start ascending and number
   * columns descending. One column sorts at a time. A column opts out with `enableSorting: false`. With
   * `groups`, rows are sorted within each group.
   * @default false
   */
  enableSorting?: boolean;
  /** Initial (uncontrolled) sorting state. */
  initialSorting?: SortingState;
  /** Controlled sorting state. */
  sorting?: SortingState;
  /** Called when the sorting state changes (controlled mode). */
  onSortingChange?: OnChangeFn<SortingState>;
  /**
   * How the table adapts to narrow viewports.
   * - `scroll` (default): wrap the table in a horizontal scroll region. It
   *   becomes focusable and named only when the table overflows.
   * - `stack`: below `stackBreakpoint`, each row becomes a card with every
   *   value labelled. The header row is hidden, so sorting isn't available.
   * - `none`: no responsive treatment.
   * @default 'scroll'
   */
  responsive?: TableResponsive;
  /**
   * The width below which a `stack` table becomes cards: `sm` (640px), `md`
   * (768px) or `lg` (1024px).
   * @default 'md'
   */
  stackBreakpoint?: TableStackBreakpoint;
  /**
   * How each card is presented when the table is stacked. `headers` promotes
   * the first cell of every row to the card's heading (USWDS
   * `usa-table--stacked-header`). Ignored unless `responsive="stack"`.
   * @default 'default'
   */
  stackedStyle?: TableStackedStyle;
  /**
   * Shown in place of the rows when there are none (or no group has any).
   * @default 'No data available'
   */
  emptyState?: ReactNode;
  /** Content for a `<tfoot>` row that spans every column. */
  footer?: ReactNode;
  /**
   * Returns a stable id for a row (forwarded to TanStack `getRowId`). With
   * `groups`, ids must be unique across all groups, and `index` counts rows
   * across all groups in order.
   */
  getRowId?: (row: TData, index: number) => string;
  /**
   * Classes for each body row (`<tr>`), merged after Vero's own. Pass a
   * function to style rows by their data, e.g.
   * `person => (person.isOnLeave ? 'bg-muted' : undefined)`. Its `index` is
   * the row's position in `data`, like `row.index` in a column's `cell`: it
   * doesn't change when the table is sorted, and with `groups` it counts rows
   * across all groups in order. Header, group
   * heading, empty-state and footer rows don't get them. A row
   * background replaces the row's `striped` tint.
   */
  rowClassName?: string | ((row: TData, index: number) => string | undefined);
  /** Additional class names for the `<table>` element. */
  className?: string;
}

/** A `DataTable` that renders one flat list of rows. */
interface DataTableFlatProps<TData> {
  /** The rows to render. */
  data: TData[];
  groups?: never;
  getGroupRows?: never;
  getGroupId?: never;
  renderGroupHeading?: never;
  groupHeadingClassName?: never;
}

/**
 * A `DataTable` that renders its rows in groups: one `<tbody>` per group,
 * each opened by a full-width heading row (`<th scope="rowgroup">`).
 */
interface DataTableGroupedProps<TData, TGroup> {
  data?: never;
  /**
   * The groups to render, in order. Each group is whatever your data has (for
   * example `{ groupId, items }` from an API); `getGroupRows` tells the table
   * where its rows are.
   */
  groups: TGroup[];
  /** Returns a group's rows, e.g. `group => group.items`. */
  getGroupRows: (group: TGroup) => TData[];
  /**
   * Renders the content of a group's heading row. Any content works; it fills
   * a `<th scope="rowgroup">` that spans every column and heads the group's
   * rows for assistive technology. `index` is the group's position in `groups`.
   */
  renderGroupHeading: (group: TGroup, index: number) => ReactNode;
  /**
   * Classes for each group's heading cell, merged after Vero's own (so they win
   * where two conflict). The cell spans every column, so a background fills the
   * whole row. Pass a function to style groups individually, e.g.
   * `group => (group.isUrgent ? 'bg-muted' : undefined)`. Its `index` is the
   * group's position in `groups`.
   */
  groupHeadingClassName?: string | ((group: TGroup, index: number) => string | undefined);
  /**
   * Returns a stable key for a group, e.g. `group => String(group.groupId)`.
   * Defaults to the group's position.
   */
  getGroupId?: (group: TGroup, index: number) => string;
}

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * The ways to give a table its accessible name: at least one of `caption`,
 * `aria-labelledby` or `aria-label`. They can be combined, for example a JSX
 * `caption` with a plain-text `aria-label` for the scroll region.
 */
export type TableAccessibleName =
  | { caption: ReactNode }
  | { 'aria-labelledby': string }
  | { 'aria-label': string };

/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * Pass either `data` (one list of rows) or `groups` with `getGroupRows` and
 * `renderGroupHeading` (rows in labelled groups), and at least one way to name
 * the table (see {@link TableAccessibleName}).
 */
export type DataTableProps<TData, TGroup = unknown> = DataTableBaseProps<TData> &
  (DataTableFlatProps<TData> | DataTableGroupedProps<TData, TGroup>) &
  TableAccessibleName;

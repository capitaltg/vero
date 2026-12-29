import { warnExperimental } from '@/lib/experimental';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import { styles } from '@/lib/styles';
import { cn } from '@/lib/utils';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  tableCaptionClasses,
  tableCellVariants,
  tableRowGroupHeaderVariants,
  tableStackClasses,
  tableStripeClass,
  tableVariants,
  type TableStackClasses,
} from '../constants';
import type {
  TableBorders,
  TableCaptionProps,
  TableCellProps,
  TableHeadProps,
  TableProps,
  TableRowGroupHeaderProps,
  TableRowProps,
  TableSectionProps,
  TableStackedStyle,
} from '../types';

/**
 * Tracks whether an element's content overflows horizontally, so the scroll
 * region only becomes a focusable, named region when it is actually
 * scrollable — avoiding a phantom tab stop on tables that fit.
 */
function useHorizontalOverflow(ref: React.RefObject<HTMLElement>) {
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => setOverflowing(el.scrollWidth > el.clientWidth);
    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return overflowing;
}

/**
 * Logs a development warning when a table has no accessible name. It checks the
 * rendered `<table>` rather than the props, so it also sees a composed
 * `TableCaption` and catches apps that don't use TypeScript. An
 * `aria-labelledby` counts only if an element it points at has text.
 */
function warnIfUnnamed(table: HTMLTableElement | null) {
  // The bare `process.env.NODE_ENV` form lets consumers' bundlers drop this from
  // production builds (see `warnExperimental`).
  if (process.env.NODE_ENV === 'production' || !table) return;

  const fromCaption = table.caption?.textContent?.trim();
  const fromLabel = table.getAttribute('aria-label')?.trim();
  const fromLabelledby = (table.getAttribute('aria-labelledby') ?? '')
    .split(/\s+/)
    .some(id => id && document.getElementById(id)?.textContent?.trim());
  if (fromCaption || fromLabel || fromLabelledby) return;

  console.warn(
    '[vero] Table: this table has no accessible name. Pass `caption` (visually hidden unless ' +
      '`showCaption` is set), `aria-labelledby` pointing at a visible heading, or `aria-label`.',
    table,
  );
}

/** Settings `Table` shares with the primitives inside it. */
interface TableContextValue {
  borders: TableBorders;
  striped: boolean;
  density: 'compact' | 'default' | 'comfortable';
  stickyHeader: boolean;
  /** The stacked classes for this table's breakpoint, or null when not stacked. */
  stack: TableStackClasses | null;
  stackedStyle: TableStackedStyle;
}

const TableContext = React.createContext<TableContextValue>({
  borders: 'rows',
  striped: false,
  density: 'default',
  stickyHeader: false,
  stack: null,
  stackedStyle: 'default',
});

/** Which section of the table a row or cell sits in. */
type TableSection = 'head' | 'body' | 'foot';

const TableSectionContext = React.createContext<TableSection | null>(null);

/**
 * Classes for a `<th>` or `<td>` from its table's settings and section, plus
 * the stacked label element when the table is stacked and the cell has one.
 */
function useCellStyles(kind: 'th' | 'td', label: React.ReactNode) {
  const { borders, density, stickyHeader, stack, stackedStyle } = useContext(TableContext);
  const section = useContext(TableSectionContext);

  const stacked = stack && section === 'body' ? stack : null;
  const headings = stackedStyle === 'headers';
  const hasLabel = stacked != null && label != null;

  return {
    className: cn(
      tableCellVariants({ kind, section, borders, density, stickyHeader }),
      stacked && [
        stacked.cell,
        borders !== 'all' && stacked.sidelessCell,
        hasLabel && stacked.labelledCell,
        headings && stacked.headingCell,
      ],
    ),
    labelElement: hasLabel ? (
      <span
        className={cn('vero-table-stacked-label', stacked.label, headings && stacked.headingLabel)}
      >
        {label}
      </span>
    ) : null,
  };
}

/** The stacked classes for a row or section, or null when they don't apply. */
function useStackClasses(section: TableSection) {
  const { stack } = useContext(TableContext);
  const current = useContext(TableSectionContext);
  return stack && current === section ? stack : null;
}

/**
 * The `<table>` element, with USWDS-inspired styling and responsive
 * (scroll / stacked) behavior. Compose with `TableCaption`, `TableHeader`,
 * `TableBody`, `TableFooter`, `TableRow`, `TableHead`, and `TableCell`.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      className,
      borders = 'rows',
      striped,
      density,
      stickyHeader,
      responsive = 'scroll',
      stackBreakpoint = 'md',
      stackedStyle = 'default',
      caption,
      showCaption = false,
      children,
      ...props
    },
    ref,
  ) => {
    // Every table mounts a `Table`, whether composed or rendered by `DataTable`.
    useEffect(() => {
      warnExperimental('Table', '`Table`, `DataTable`, and the other table components are');
    }, []);

    const tableRef = useRef<HTMLTableElement>(null);
    const composedRef = useComposedRefs(ref, tableRef);

    const scrollRef = useRef<HTMLDivElement>(null);
    const overflowing = useHorizontalOverflow(scrollRef);

    const stacked = responsive === 'stack';
    const context = useMemo<TableContextValue>(
      () => ({
        borders: borders ?? 'rows',
        striped: striped ?? false,
        density: density ?? 'default',
        stickyHeader: stickyHeader ?? false,
        stack: stacked ? tableStackClasses[stackBreakpoint] : null,
        stackedStyle,
      }),
      [borders, striped, density, stickyHeader, stacked, stackBreakpoint, stackedStyle],
    );

    // The <caption> names the table itself. The scroll region needs its own
    // name, so it reuses an explicit aria-label when there is one and falls
    // back to the caption's text.
    const captionText = typeof caption === 'string' ? caption : undefined;
    const ariaLabel = props['aria-label'];
    const regionLabel = ariaLabel ?? captionText;
    const ariaLabelledby = props['aria-labelledby'];

    // After mount, and whenever a naming prop changes.
    useEffect(() => {
      warnIfUnnamed(tableRef.current);
    }, [caption, ariaLabel, ariaLabelledby]);

    const table = (
      <table
        ref={composedRef}
        className={cn(tableVariants({ borders, striped, density, stickyHeader }), className)}
        {...props}
      >
        {caption != null ? <TableCaption visible={showCaption}>{caption}</TableCaption> : null}
        {/* Reset the section so a table nested in a cell starts fresh. */}
        <TableContext.Provider value={context}>
          <TableSectionContext.Provider value={null}>{children}</TableSectionContext.Provider>
        </TableContext.Provider>
      </table>
    );

    if (responsive !== 'scroll') return table;

    // Only expose the wrapper as a focusable, named region when the content
    // actually overflows. A region needs an accessible name, so when there is
    // nothing to name it with — no aria-label, no plain-text caption — fall
    // back to a plain (still keyboard-scrollable) container rather than emit an
    // unnamed region.
    const hasName = Boolean(regionLabel || ariaLabelledby);
    const regionProps = overflowing
      ? hasName
        ? {
            role: 'region',
            tabIndex: 0,
            'aria-label': regionLabel,
            'aria-labelledby': ariaLabelledby,
          }
        : { tabIndex: 0 }
      : {};

    return (
      <div
        ref={scrollRef}
        className={cn('vero-table-scroll overflow-x-auto', overflowing && styles.focusRingVisible)}
        {...regionProps}
      >
        {table}
      </div>
    );
  },
);
Table.displayName = 'Table';

/**
 * `<caption>` for a `Table`. Every table should have one so it has an
 * accessible name. It is visually hidden unless `visible` is set.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableCaption = React.forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  ({ className, visible = false, ...props }, ref) => (
    <caption
      ref={ref}
      className={cn('vero-table-caption', tableCaptionClasses, !visible && 'sr-only', className)}
      {...props}
    />
  ),
);
TableCaption.displayName = 'TableCaption';

/**
 * `<thead>` for a `Table`.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableHeader = React.forwardRef<HTMLTableSectionElement, TableSectionProps>(
  ({ className, ...props }, ref) => {
    // The header sets the section rather than sitting in one, so it reads the
    // table's stacked classes directly.
    const { stack } = useContext(TableContext);
    return (
      <TableSectionContext.Provider value="head">
        <thead ref={ref} className={cn('vero-table-header', stack?.header, className)} {...props} />
      </TableSectionContext.Provider>
    );
  },
);
TableHeader.displayName = 'TableHeader';

/**
 * `<tbody>` for a `Table`. Use multiple `TableBody` blocks to create
 * visual row-group sections.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableBody = React.forwardRef<HTMLTableSectionElement, TableSectionProps>(
  ({ className, ...props }, ref) => (
    <TableSectionContext.Provider value="body">
      <tbody ref={ref} className={cn('vero-table-body', className)} {...props} />
    </TableSectionContext.Provider>
  ),
);
TableBody.displayName = 'TableBody';

/**
 * `<tfoot>` for a `Table`.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableFooter = React.forwardRef<HTMLTableSectionElement, TableSectionProps>(
  ({ className, ...props }, ref) => (
    <TableSectionContext.Provider value="foot">
      <tfoot ref={ref} className={cn('vero-table-footer font-bold', className)} {...props} />
    </TableSectionContext.Provider>
  ),
);
TableFooter.displayName = 'TableFooter';

/**
 * `<tr>` for a `Table`.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, ...props }, ref) => {
    const { striped } = useContext(TableContext);
    const section = useContext(TableSectionContext);
    const stacked = useStackClasses('body');
    const stripe =
      striped && section === 'body' ? (stacked?.stripe ?? tableStripeClass) : undefined;
    return (
      <tr ref={ref} className={cn('vero-table-row', stripe, stacked?.row, className)} {...props} />
    );
  },
);
TableRow.displayName = 'TableRow';

/**
 * `<th>` for a `Table`. Its `scope` defaults from where it sits: `col` in
 * `TableHeader` (`colgroup` when it spans columns), and `row` in `TableBody`
 * and `TableFooter`. Set `label` on body cells when the table stacks.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, scope, label, children, ...props }, ref) => {
    const cell = useCellStyles('th', label);
    const section = useContext(TableSectionContext);
    const defaultScope =
      section === 'body' || section === 'foot'
        ? 'row'
        : Number(props.colSpan ?? 1) > 1
          ? 'colgroup'
          : 'col';
    return (
      <th
        ref={ref}
        className={cn('vero-table-head', cell.className, className)}
        scope={scope ?? defaultScope}
        {...props}
      >
        {cell.labelElement}
        {children}
      </th>
    );
  },
);
TableHead.displayName = 'TableHead';

/**
 * `<td>` for a `Table`. Pass `label` when the table stacks.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, label, children, ...props }, ref) => {
    const cell = useCellStyles('td', label);
    return (
      <td ref={ref} className={cn('vero-table-cell', cell.className, className)} {...props}>
        {cell.labelElement}
        {children}
      </td>
    );
  },
);
TableCell.displayName = 'TableCell';

/**
 * The heading row of a row group: a `<tr>` holding one full-width
 * `<th scope="rowgroup">`, which heads every row in its `<tbody>` for
 * assistive technology. Put it first in a `TableBody`, one group per body.
 *
 * Exported for early feedback; the API may change or be removed without a major
 * version bump. See https://capitaltg.github.io/vero/
 *
 * @experimental
 */
const TableRowGroupHeader = React.forwardRef<HTMLTableCellElement, TableRowGroupHeaderProps>(
  ({ className, ...props }, ref) => {
    const { borders, density, stickyHeader } = useContext(TableContext);
    const stacked = useStackClasses('body');
    // Not a `TableRow`: the heading row stays out of the card styling and out
    // of the striping count (which counts `.vero-table-row`s).
    return (
      <tr className="vero-table-row-group-header-row">
        <th
          ref={ref}
          className={cn(
            'vero-table-row-group-header',
            tableCellVariants({
              kind: 'th',
              section: 'body',
              borders,
              density,
              stickyHeader,
            }),
            tableRowGroupHeaderVariants({ borders }),
            stacked?.rowGroupHeader,
            className,
          )}
          scope="rowgroup"
          {...props}
        />
      </tr>
    );
  },
);
TableRowGroupHeader.displayName = 'TableRowGroupHeader';

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableRowGroupHeader,
};

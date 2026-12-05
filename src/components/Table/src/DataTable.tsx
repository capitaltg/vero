import { styles } from '@/lib/styles';
import { cn } from '@/lib/utils';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type Column,
  type OnChangeFn,
  type Row,
  type SortingState,
} from '@tanstack/react-table';
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DataTableColumnMeta, DataTableProps } from '../types';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableRowGroupHeader,
} from './Table';

const alignClass = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const;

const alignJustify = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
} as const;

/**
 * A column's {@link DataTableColumnMeta}. TanStack types `meta` as its own
 * (empty, unless an app augments it) `ColumnMeta`; `columns` is typed as
 * `DataTableColumnDef[]`, so reading it as our options is safe.
 */
function getMeta<TData>(column: Column<TData, unknown>): DataTableColumnMeta | undefined {
  return column.columnDef.meta as DataTableColumnMeta | undefined;
}

/** Best-effort human label for a column (its string header, else its id). */
function getColumnLabel<TData>(column: Column<TData, unknown>): string {
  const header = column.columnDef.header;
  return typeof header === 'string' ? header : column.id;
}

/** Label rendered above a cell's value in stacked (card) mode. */
function getStackLabel<TData>(column: Column<TData, unknown>): string {
  return getMeta(column)?.stackedLabel ?? getColumnLabel(column);
}

function SortIcon({ state }: { state: false | 'asc' | 'desc' }) {
  const Icon = state === 'asc' ? ArrowUp : state === 'desc' ? ArrowDown : ChevronsUpDown;
  return (
    <Icon aria-hidden="true" className={cn('ml-1 h-4 w-4 shrink-0', !state && 'opacity-50')} />
  );
}

function DataTableInner<TData, TGroup>(
  {
    data,
    groups,
    getGroupRows,
    getGroupId,
    renderGroupHeading,
    columns,
    caption,
    captionHidden = false,
    enableSorting = false,
    initialSorting,
    sorting: controlledSorting,
    onSortingChange,
    responsive = 'scroll',
    stackBreakpoint = 'md',
    stackedStyle = 'default',
    variant,
    striped,
    density,
    stickyHeader,
    emptyState = 'No data available',
    footer,
    getRowId,
    className,
    ...props
  }: DataTableProps<TData, TGroup>,
  ref: React.ForwardedRef<HTMLTableElement>,
) {
  // With `groups`, TanStack gets every group's rows as one flat list, so it
  // sorts them in one pass; `rowGroup` maps each row's index back to its group.
  const { rowData, rowGroup } = useMemo(() => {
    if (!groups || !getGroupRows) return { rowData: data ?? [], rowGroup: null };
    const flat: TData[] = [];
    const owner: number[] = [];
    groups.forEach((group, index) => {
      for (const row of getGroupRows(group)) {
        flat.push(row);
        owner.push(index);
      }
    });
    return { rowData: flat, rowGroup: owner };
  }, [data, groups, getGroupRows]);

  const ariaLabelProp = props['aria-label'];
  const ariaLabelledby = props['aria-labelledby'];

  const [internalSorting, setInternalSorting] = useState<SortingState>(initialSorting ?? []);
  const isControlled = controlledSorting !== undefined;
  const sorting = isControlled ? controlledSorting : internalSorting;

  const handleSortingChange: OnChangeFn<SortingState> = useCallback(
    updater => {
      if (!isControlled) {
        setInternalSorting(prev => (typeof updater === 'function' ? updater(prev) : updater));
      }
      onSortingChange?.(updater);
    },
    [isControlled, onSortingChange],
  );

  const table = useReactTable({
    data: rowData,
    columns,
    state: { sorting },
    enableSorting,
    onSortingChange: handleSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    getRowId,
  });

  // Announce sort changes to screen readers via a polite live region.
  const [announcement, setAnnouncement] = useState('');
  const hasMounted = useRef(false);
  useEffect(() => {
    if (!enableSorting) return;
    // Don't announce the initial (possibly pre-sorted) state on mount.
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (sorting.length === 0) {
      setAnnouncement('Table is no longer sorted');
      return;
    }
    const primary = sorting[0];
    const column = table.getColumn(primary.id);
    const label = column ? getColumnLabel(column) : primary.id;
    setAnnouncement(`Sorted by ${label}, ${primary.desc ? 'descending' : 'ascending'}`);
  }, [sorting, enableSorting, table]);

  const rows = table.getRowModel().rows;
  const leafColumnCount = table.getVisibleLeafColumns().length;

  const renderRow = (row: Row<TData>) => (
    <TableRow key={row.id}>
      {row.getVisibleCells().map(cell => {
        const meta = getMeta(cell.column);
        const isRowHeader = meta?.isRowHeader;
        const align = meta?.align ?? 'left';
        const content = flexRender(cell.column.columnDef.cell, cell.getContext());

        // Each cell takes its column's label; the primitives only
        // render it while the table is stacked.
        const label = getStackLabel(cell.column);

        return isRowHeader ? (
          <TableHead key={cell.id} className={alignClass[align]} label={label} scope="row">
            {content}
          </TableHead>
        ) : (
          <TableCell key={cell.id} className={alignClass[align]} label={label}>
            {content}
          </TableCell>
        );
      })}
    </TableRow>
  );

  // Split the sorted rows back into their groups. `row.index` is the row's
  // position in `rowData`, so sorting keeps each row with its own group.
  const groupedRows = useMemo(() => {
    if (!rowGroup || !groups) return null;
    const buckets: Row<TData>[][] = groups.map(() => []);
    for (const row of rows) buckets[rowGroup[row.index]].push(row);
    return buckets;
  }, [rows, rowGroup, groups]);

  return (
    <>
      <Table
        ref={ref}
        aria-label={ariaLabelProp}
        aria-labelledby={ariaLabelledby}
        caption={caption}
        captionHidden={captionHidden}
        className={className}
        density={density}
        responsive={responsive}
        stackBreakpoint={stackBreakpoint}
        stackedStyle={stackedStyle}
        stickyHeader={stickyHeader}
        striped={striped}
        variant={variant}
      >
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => {
                const canSort = enableSorting && header.column.getCanSort();
                const sorted = header.column.getIsSorted();
                const align = getMeta(header.column)?.align ?? 'left';
                const scope = header.colSpan > 1 ? 'colgroup' : 'col';

                // A placeholder header exists only to keep grouped columns
                // aligned (e.g. the top-left corner above an ungrouped column).
                // Render it as an empty, hidden cell so it doesn't register as
                // an empty table header for assistive tech.
                if (header.isPlaceholder) {
                  return (
                    <TableCell
                      key={header.id}
                      aria-hidden="true"
                      className="bg-muted"
                      colSpan={header.colSpan}
                    />
                  );
                }

                return (
                  <TableHead
                    key={header.id}
                    aria-sort={
                      !canSort
                        ? undefined
                        : sorted === 'asc'
                          ? 'ascending'
                          : sorted === 'desc'
                            ? 'descending'
                            : 'none'
                    }
                    className={alignClass[align]}
                    colSpan={header.colSpan}
                    scope={scope}
                  >
                    {canSort ? (
                      <button
                        className={cn(
                          'inline-flex w-full items-center font-bold',
                          alignJustify[align],
                          styles.focusRingVisible,
                        )}
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <SortIcon state={sorted} />
                      </button>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>

        {rows.length === 0 ? (
          <TableBody>
            <TableRow>
              <TableCell className="text-center text-muted-foreground" colSpan={leafColumnCount}>
                {emptyState}
              </TableCell>
            </TableRow>
          </TableBody>
        ) : groupedRows && groups && renderGroupHeading ? (
          groups.map((group, index) => (
            <TableBody key={getGroupId?.(group, index) ?? index}>
              <TableRowGroupHeader colSpan={leafColumnCount}>
                {renderGroupHeading(group)}
              </TableRowGroupHeader>
              {groupedRows[index].map(renderRow)}
            </TableBody>
          ))
        ) : (
          <TableBody>{rows.map(renderRow)}</TableBody>
        )}

        {footer != null ? (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={leafColumnCount}>{footer}</TableCell>
            </TableRow>
          </TableFooter>
        ) : null}
      </Table>

      <div aria-live="polite" className="sr-only" role="status">
        {announcement}
      </div>
    </>
  );
}

const DataTableBase = React.forwardRef(DataTableInner);
DataTableBase.displayName = 'DataTable';

// forwardRef erases the generic, so re-assert it (same pattern as Autocomplete).
/**
 * @experimental Exported for early feedback; the API may change or be
 * removed without a major version bump. See https://capitaltg.github.io/vero/
 *
 * Config-driven, accessible table. Pass `data` + `columns` and it renders
 * through the `Table` primitives — with column grouping, row headers,
 * sorting, and scroll / stacked responsive behavior built in. Pass `groups`
 * (with `getGroupRows` and `renderGroupHeading`) instead of `data` to render
 * the rows in labelled groups.
 */
const DataTable = DataTableBase as unknown as <TData, TGroup = unknown>(
  props: DataTableProps<TData, TGroup> & { ref?: React.ForwardedRef<HTMLTableElement> },
) => React.ReactElement;

export { DataTable };

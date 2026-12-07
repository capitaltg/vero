import { DataTable } from '../src/DataTable';
import type { DataTableColumnDef } from '../types';
import { people, personColumns, type Person } from './sampleData';

/**
 * Per-column classes. `headerClassName` styles a column's header cell and
 * `cellClassName` each of its body cells, merged after Vero's own classes. Here
 * they shade the row-header column and tint the salary column.
 */
const columns: DataTableColumnDef<Person>[] = personColumns.map(column => {
  if ('accessorKey' in column && column.accessorKey === 'name') {
    return {
      ...column,
      meta: { ...column.meta, headerClassName: 'bg-muted', cellClassName: 'bg-muted' },
    };
  }
  if ('accessorKey' in column && column.accessorKey === 'salary') {
    return {
      ...column,
      meta: { ...column.meta, cellClassName: 'font-semibold text-primary dark:text-primary-300' },
    };
  }
  return column;
});

export const DataTableColumnClasses = () => (
  <DataTable borders="columns" caption="Team roster" columns={columns} data={people} />
);

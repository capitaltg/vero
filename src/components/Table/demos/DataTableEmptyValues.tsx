import { DataTable } from '../src/DataTable';
import type { DataTableColumnDef } from '../types';

interface Contact {
  name: string;
  phone: string | null;
  extension: string;
  openCases: number | null;
}

const contacts: Contact[] = [
  { name: 'Ada Lovelace', phone: '(202) 555-0143', extension: '214', openCases: 3 },
  { name: 'Alan Turing', phone: null, extension: '', openCases: 0 },
  { name: 'Grace Hopper', phone: '(212) 555-0187', extension: '', openCases: null },
];

/** A dash for sighted users, words for screen readers. */
const EmptyValue = () => (
  <>
    <span aria-hidden="true">—</span>
    <span className="sr-only">No value</span>
  </>
);

/** Only `null`, `undefined` and `''` are empty: `0` and `false` are real values. */
const orEmpty = (value: unknown) =>
  value == null || value === '' ? <EmptyValue /> : String(value);

const columns: DataTableColumnDef<Contact>[] = [
  { accessorKey: 'name', header: 'Name', meta: { isRowHeader: true } },
  { accessorKey: 'phone', header: 'Phone', cell: info => orEmpty(info.getValue()) },
  { accessorKey: 'extension', header: 'Extension', cell: info => orEmpty(info.getValue()) },
  {
    accessorKey: 'openCases',
    header: 'Open cases',
    meta: { align: 'right' },
    cell: info => orEmpty(info.getValue()),
  },
];

export const DataTableEmptyValues = () => (
  <DataTable caption="Contacts" columns={columns} data={contacts} />
);

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../src/Table';
import type { TableProps } from '../types';

const rows = [
  { fruit: 'Apples', qty: 12, price: '$0.50' },
  { fruit: 'Bananas', qty: 8, price: '$0.25' },
  { fruit: 'Cherries', qty: 30, price: '$0.10' },
];

const Sample = ({ label, ...props }: { label: string } & TableProps) => (
  <Table aria-label={label} responsive="none" {...props}>
    <TableCaption>{label}</TableCaption>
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
      {rows.map(row => (
        <TableRow key={row.fruit}>
          <TableHead scope="row">{row.fruit}</TableHead>
          <TableCell className="text-right">{row.qty}</TableCell>
          <TableCell className="text-right">{row.price}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

/** The `borders`, `accent`, `striped`, and `density` style options. */
export const TableStyleVariants = () => (
  <div className="flex flex-col gap-8">
    <Sample label="All borders (default)" />
    <Sample borders="inner" label="Inner borders" />
    <Sample borders="rows" label="Row borders" />
    <Sample borders="columns" label="Column borders" />
    <Sample striped borders="none" label="No borders, striped" />
    <Sample accent borders="rows" label="Row borders with accent" />
    <Sample striped label="Striped" />
    <Sample density="compact" label="Compact" />
  </div>
);

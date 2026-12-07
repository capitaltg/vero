import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../src/Table';
import type { TableProps } from '../types';

const rows = [
  { fruit: 'Apples', qty: 12, price: '$0.50' },
  { fruit: 'Bananas', qty: 8, price: '$0.25' },
  { fruit: 'Cherries', qty: 30, price: '$0.10' },
  { fruit: 'Dates', qty: 24, price: '$0.40' },
];

/**
 * A small fruit table the style examples share, so each one's source shows only the prop it
 * sets. The Default example shows the full markup.
 */
export const FruitTable = (props: TableProps) => (
  <Table caption="Fruit inventory" responsive="none" {...props}>
    <TableHeader>
      <TableRow>
        <TableHead>Fruit</TableHead>
        <TableHead className="text-right">Qty</TableHead>
        <TableHead className="text-right">Price</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map(row => (
        <TableRow key={row.fruit}>
          <TableHead>{row.fruit}</TableHead>
          <TableCell className="text-right tabular-nums">{row.qty}</TableCell>
          <TableCell className="text-right tabular-nums">{row.price}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

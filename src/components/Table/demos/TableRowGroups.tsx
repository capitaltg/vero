import {
  Table,
  TableBody,
  TableCell,
  TableGroupHeading,
  TableHead,
  TableHeader,
  TableRow,
} from '../src/Table';

/**
 * Row groups with the primitives. Each `<TableBody>` is one group, opened by a
 * `TableGroupHeading`: a full-width `<th scope="rowgroup">` that heads the
 * rows below it. Give it the table's column count as `colSpan`.
 */
export const TableRowGroups = () => (
  <Table caption="Employees by department">
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Name</TableHead>
        <TableHead scope="col">Role</TableHead>
        <TableHead scope="col">Location</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableGroupHeading colSpan={3}>Engineering</TableGroupHeading>
      <TableRow>
        <TableHead scope="row">Ada Lovelace</TableHead>
        <TableCell>Engineer</TableCell>
        <TableCell>London</TableCell>
      </TableRow>
      <TableRow>
        <TableHead scope="row">Grace Hopper</TableHead>
        <TableCell>Engineer</TableCell>
        <TableCell>New York</TableCell>
      </TableRow>
    </TableBody>
    <TableBody>
      <TableGroupHeading colSpan={3}>Research</TableGroupHeading>
      <TableRow>
        <TableHead scope="row">Alan Turing</TableHead>
        <TableCell>Researcher</TableCell>
        <TableCell>Manchester</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

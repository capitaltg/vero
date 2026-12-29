import { DataTable } from '../src/DataTable';
import { people, personColumns } from './sampleData';

/**
 * Classes on the body rows. `rowClassName` takes a string for every row, or a
 * function that gets the row's data. Here it shades everyone in Hampton.
 */
export const DataTableRowClasses = () => (
  <DataTable
    enableSorting
    caption="Team roster"
    columns={personColumns}
    data={people}
    rowClassName={person => (person.location === 'Hampton' ? 'bg-muted' : undefined)}
  />
);

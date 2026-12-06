import { DataTable } from '../src/DataTable';
import { departmentColumns, departmentGroups, departmentNames } from './sampleData';

/**
 * `borders="rows"` on grouped rows: a heavier rule under the headers, a light
 * line under each row, and room above each group's heading.
 */
export const DataTableRowBorders = () => (
  <DataTable
    enableSorting
    borders="rows"
    caption="Employees by department"
    columns={departmentColumns}
    getGroupId={group => String(group.groupId)}
    getGroupRows={group => group.items}
    groups={departmentGroups}
    renderGroupHeading={group => (
      <>
        {departmentNames[group.groupId]}{' '}
        <span className="font-normal text-muted-foreground">
          {group.items.length} {group.items.length === 1 ? 'person' : 'people'}
        </span>
      </>
    )}
  />
);

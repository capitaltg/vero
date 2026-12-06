import { DataTable } from '../src/DataTable';
import { departmentColumns, departmentGroups, departmentNames } from './sampleData';

/**
 * `borders="rows"` with `accent`: a line under each row, with the header rule
 * and each group's heading in the primary color. It picks up the theme's
 * primary, so the USWDS theme gets the USWDS blue.
 */
export const DataTableAccent = () => (
  <DataTable
    accent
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

import { DataTable } from '../src/DataTable';
import { departmentColumns, departmentGroups, departmentNames } from './sampleData';

/**
 * Grouped rows in stacked mode. Below the breakpoint each group's heading
 * becomes a full-width bar, and the rows under it become labelled cards.
 */
export const DataTableRowGroupsStacked = () => (
  <DataTable
    caption="Employees by department"
    columns={departmentColumns}
    getGroupId={group => String(group.groupId)}
    getGroupRows={group => group.items}
    groups={departmentGroups}
    renderGroupHeading={group => departmentNames[group.groupId]}
    responsive="stack"
  />
);

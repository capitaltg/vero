import { DataTable } from '../src/DataTable';
import { departmentColumns, departmentGroups, departmentNames } from './sampleData';

/**
 * Classes on the group headings. `groupHeadingClassName` styles the heading
 * cell itself, merged after Vero's own classes, so the background fills the
 * full width of the table. `pt-2` evens out the padding, since a heading has
 * extra room above it by default.
 */
export const DataTableGroupHeadingClasses = () => (
  <DataTable
    caption="Employees by department"
    columns={departmentColumns}
    getGroupId={group => String(group.groupId)}
    getGroupRows={group => group.items}
    groupHeadingClassName="bg-muted pt-2"
    groups={departmentGroups}
    renderGroupHeading={group => departmentNames[group.groupId]}
  />
);

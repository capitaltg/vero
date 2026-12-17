import { DataTable } from '../src/DataTable';
import { departmentColumns, departmentGroups, departmentNames } from './sampleData';

/**
 * Rows in groups. Pass `groups` instead of `data`, with `getGroupRows` to say
 * where each group's rows are and `renderGroupHeading` for its heading. Each
 * group becomes a `<tbody>` opened by a full-width `<th scope="rowgroup">`, so
 * the heading is announced with the rows it heads.
 */
export const DataTableRowGroups = () => (
  <DataTable
    enableSorting
    caption="Employees by department"
    columns={departmentColumns}
    getGroupId={group => String(group.groupId)}
    getGroupRows={group => group.items}
    groups={departmentGroups}
    renderGroupHeading={group => (
      <>
        {departmentNames[group.groupId]}{' '}
        <span className="font-normal">
          ({group.items.length} {group.items.length === 1 ? 'person' : 'people'})
        </span>
      </>
    )}
  />
);

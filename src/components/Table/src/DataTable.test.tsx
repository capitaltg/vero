import { expectNoViolations } from '@/test/utils';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { createColumnHelper, type ColumnDef } from '@tanstack/react-table';
import type { DataTableColumnDef } from '../types';
import { DataTableColumnClasses } from '../demos/DataTableColumnClasses';
import { DataTableEmptyValues } from '../demos/DataTableEmptyValues';
import { DataTableRowGroups } from '../demos/DataTableRowGroups';
import { DataTableRowGroupsStacked } from '../demos/DataTableRowGroupsStacked';
import {
  departmentColumns,
  departmentGroups,
  groupedPersonColumns,
  type DepartmentGroup,
  people,
  personColumns,
  type Person,
} from '../demos/sampleData';
import { DataTable } from './DataTable';

describe('DataTable', () => {
  describe('Accessibility', () => {
    it('has no violations with a caption', async () => {
      const { container } = render(
        <DataTable caption="Team roster" columns={personColumns} data={people} />,
      );
      expectNoViolations(await axe(container));
    });

    it('has no violations with empty-value placeholders', async () => {
      const { container } = render(<DataTableEmptyValues />);
      expectNoViolations(await axe(container));
    });

    it('has no violations when sortable', async () => {
      const { container } = render(
        <DataTable enableSorting caption="Team roster" columns={personColumns} data={people} />,
      );
      expectNoViolations(await axe(container));
    });

    it('has no violations with grouped columns', async () => {
      const { container } = render(
        <DataTable caption="Team roster" columns={groupedPersonColumns} data={people} />,
      );
      expectNoViolations(await axe(container));
    });

    it('has no violations in stacked mode', async () => {
      const { container } = render(
        <DataTable
          caption="Team roster"
          columns={personColumns}
          data={people}
          responsive="stack"
        />,
      );
      expectNoViolations(await axe(container));
    });

    it('has no violations in stacked mode with card headings', async () => {
      const { container } = render(
        <DataTable
          caption="Team roster"
          columns={personColumns}
          data={people}
          responsive="stack"
          stackedStyle="headers"
        />,
      );
      expectNoViolations(await axe(container));
    });

    it('has no violations with row groups', async () => {
      const { container } = render(<DataTableRowGroups />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with row groups in stacked mode', async () => {
      const { container } = render(<DataTableRowGroupsStacked />);
      expectNoViolations(await axe(container));
    });

    it('has no violations when empty', async () => {
      const { container } = render(
        <DataTable caption="Team roster" columns={personColumns} data={[] as Person[]} />,
      );
      expectNoViolations(await axe(container));
    });
  });

  it('marks the isRowHeader column as a row header', () => {
    render(<DataTable caption="Team roster" columns={personColumns} data={people} />);
    const ada = screen.getByRole('rowheader', { name: 'Ada Lovelace' });
    expect(ada.tagName).toBe('TH');
    expect(ada).toHaveAttribute('scope', 'row');
  });

  it('applies scope="colgroup" to group headers', () => {
    render(<DataTable caption="Team roster" columns={groupedPersonColumns} data={people} />);
    const group = screen.getByRole('columnheader', { name: 'Employment' });
    expect(group).toHaveAttribute('scope', 'colgroup');
    expect(group).toHaveAttribute('colspan', '2');
  });

  it('renders the empty state spanning all columns', () => {
    render(
      <DataTable
        caption="Team roster"
        columns={personColumns}
        data={[] as Person[]}
        emptyState="No team members found."
      />,
    );
    const cell = screen.getByText('No team members found.');
    expect(cell).toHaveAttribute('colspan', String(personColumns.length));
  });

  describe('sorting', () => {
    it('does not render sort controls when sorting is disabled', () => {
      render(<DataTable caption="Team roster" columns={personColumns} data={people} />);
      expect(screen.queryByRole('button', { name: 'Role' })).not.toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: 'Role' })).not.toHaveAttribute('aria-sort');
    });

    it('cycles aria-sort ascending → descending → none and announces the change', async () => {
      const user = userEvent.setup();
      render(
        <DataTable enableSorting caption="Team roster" columns={personColumns} data={people} />,
      );

      const header = screen.getByRole('columnheader', { name: 'Role' });
      const button = screen.getByRole('button', { name: 'Role' });
      const status = screen.getByRole('status');

      expect(header).toHaveAttribute('aria-sort', 'none');

      await user.click(button);
      expect(header).toHaveAttribute('aria-sort', 'ascending');
      expect(status).toHaveTextContent('Sorted by Role, ascending');

      await user.click(button);
      expect(header).toHaveAttribute('aria-sort', 'descending');
      expect(status).toHaveTextContent('Sorted by Role, descending');

      await user.click(button);
      expect(header).toHaveAttribute('aria-sort', 'none');
      expect(status).toHaveTextContent('Table is no longer sorted');
    });

    it('sorts by one column at a time, even with Shift held', async () => {
      const user = userEvent.setup();
      const columns = personColumns.map(column => ({ ...column, enableMultiSort: true }));
      render(
        <DataTable
          enableSorting
          caption="Team roster"
          columns={columns}
          data={people}
          initialSorting={[{ id: 'name', desc: false }]}
        />,
      );

      await user.keyboard('{Shift>}');
      await user.click(screen.getByRole('button', { name: 'Location' }));
      expect(screen.getByRole('columnheader', { name: 'Location' })).toHaveAttribute(
        'aria-sort',
        'ascending',
      );
      expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
        'aria-sort',
        'none',
      );
      expect(screen.getByRole('status')).toHaveTextContent('Sorted by Location, ascending');

      await user.click(screen.getByRole('button', { name: 'Location' }));
      await user.keyboard('{/Shift}');
      expect(screen.getByRole('status')).toHaveTextContent('Sorted by Location, descending');
    });

    it('announces a JSX header by its stackedLabel, and a string header by its text', async () => {
      const user = userEvent.setup();
      const columns: DataTableColumnDef<Person>[] = [
        { accessorKey: 'name', header: 'Name', meta: { stackedLabel: 'Full name' } },
        {
          accessorKey: 'salary',
          header: () => <span>Annual salary</span>,
          meta: { stackedLabel: 'Annual salary' },
        },
        { accessorKey: 'role', header: () => <span>Job</span> },
      ];
      render(<DataTable enableSorting caption="Team roster" columns={columns} data={people} />);
      const status = screen.getByRole('status');

      await user.click(screen.getByRole('button', { name: 'Annual salary' }));
      expect(status).toHaveTextContent('Sorted by Annual salary, descending');
      await user.click(screen.getByRole('button', { name: 'Name' }));
      expect(status).toHaveTextContent('Sorted by Name, ascending');
      await user.click(screen.getByRole('button', { name: 'Job' }));
      expect(status).toHaveTextContent('Sorted by role, ascending');
    });

    it('reorders rows when a column is sorted', async () => {
      const user = userEvent.setup();
      render(
        <DataTable enableSorting caption="Team roster" columns={personColumns} data={people} />,
      );

      await user.click(screen.getByRole('button', { name: 'Name' }));
      const rowHeaders = screen.getAllByRole('rowheader').map(el => el.textContent);
      expect(rowHeaders).toEqual([...rowHeaders].sort());
    });
  });

  describe('rowClassName', () => {
    const highlighted = () =>
      screen
        .getAllByRole('row')
        .filter(row => row.classList.contains('bg-muted'))
        .map(row => within(row).getByRole('rowheader').textContent);
    const hampton = (person: Person) => (person.location === 'Hampton' ? 'bg-muted' : undefined);

    it('adds a string to every body row, but not the header or footer', () => {
      const { container } = render(
        <DataTable
          caption="Team roster"
          columns={personColumns}
          data={people}
          footer="Total"
          rowClassName="bg-muted"
        />,
      );
      const bodyRows = container.querySelectorAll('tbody tr');
      expect(bodyRows).toHaveLength(people.length);
      bodyRows.forEach(row => expect(row).toHaveClass('vero-table-row', 'bg-muted'));
      expect(container.querySelector('thead tr')).not.toHaveClass('bg-muted');
      expect(container.querySelector('tfoot tr')).not.toHaveClass('bg-muted');
    });

    it("calls a function with the row's data, and follows the row when sorted", async () => {
      const user = userEvent.setup();
      render(
        <DataTable
          enableSorting
          caption="Team roster"
          columns={personColumns}
          data={people}
          rowClassName={hampton}
        />,
      );
      expect(highlighted()).toEqual(['Katherine Johnson', 'Mary Jackson']);

      await user.click(screen.getByRole('button', { name: 'Name' }));
      await user.click(screen.getByRole('button', { name: 'Name' }));
      expect(highlighted()).toEqual(['Mary Jackson', 'Katherine Johnson']);
    });

    it("passes the row's index in the data, which sorting doesn't change", async () => {
      const user = userEvent.setup();
      render(
        <DataTable
          enableSorting
          caption="Team roster"
          columns={personColumns}
          data={people}
          rowClassName={(_person, index) => (index === 0 ? 'bg-muted' : undefined)}
        />,
      );
      expect(highlighted()).toEqual(['Ada Lovelace']);

      await user.click(screen.getByRole('button', { name: 'Name' }));
      await user.click(screen.getByRole('button', { name: 'Name' }));
      expect(screen.getAllByRole('rowheader').at(-1)).toHaveTextContent('Ada Lovelace');
      expect(highlighted()).toEqual(['Ada Lovelace']);
    });

    it('counts the index across groups', () => {
      render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groups={departmentGroups}
          renderGroupHeading={group => group.groupId}
          rowClassName={(_person, index) => (index === 3 ? 'bg-muted' : undefined)}
        />,
      );
      // The first group has three rows, so index 3 is the second group's first.
      expect(highlighted()).toEqual(['Alan Turing']);
    });

    it('styles rows in groups, but not the group headings', () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groups={departmentGroups}
          renderGroupHeading={group => group.groupId}
          rowClassName={hampton}
        />,
      );
      expect(highlighted()).toEqual(['Mary Jackson', 'Katherine Johnson']);
      container
        .querySelectorAll('th[scope="rowgroup"]')
        .forEach(heading => expect(heading.parentElement).not.toHaveClass('bg-muted'));
    });

    it('leaves the empty-state row alone', () => {
      render(
        <DataTable
          caption="Team roster"
          columns={personColumns}
          data={[] as Person[]}
          rowClassName="bg-muted"
        />,
      );
      expect(screen.getByText('No data available').closest('tr')).not.toHaveClass('bg-muted');
    });
  });

  describe('row groups', () => {
    const headings = (container: HTMLElement) =>
      Array.from(container.querySelectorAll<HTMLTableCellElement>('th[scope="rowgroup"]'));
    const namesIn = (body: Element) =>
      Array.from(body.querySelectorAll('th[scope="row"]')).map(el => el.textContent);

    it('renders one <tbody> per group, opened by a full-width rowgroup heading', () => {
      const { container } = render(<DataTableRowGroups />);
      const bodies = container.querySelectorAll('tbody');
      expect(bodies).toHaveLength(3);

      bodies.forEach(body => {
        const firstRow = body.querySelector('tr')!;
        const heading = firstRow.children[0];
        expect(firstRow.children).toHaveLength(1);
        expect(heading.tagName).toBe('TH');
        expect(heading).toHaveAttribute('scope', 'rowgroup');
        expect(heading).toHaveAttribute('colspan', String(departmentColumns.length));
      });
      expect(headings(container).map(h => h.textContent)).toEqual([
        'Engineering (3 people)',
        'Research (1 person)',
        'Analytics (1 person)',
      ]);
    });

    it("puts each group's rows in its own body, in order", () => {
      const { container } = render(<DataTableRowGroups />);
      const bodies = container.querySelectorAll('tbody');
      expect(namesIn(bodies[0])).toEqual(['Ada Lovelace', 'Grace Hopper', 'Mary Jackson']);
      expect(namesIn(bodies[1])).toEqual(['Alan Turing']);
      expect(namesIn(bodies[2])).toEqual(['Katherine Johnson']);
    });

    it('passes the whole group to renderGroupHeading', () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groups={departmentGroups}
          renderGroupHeading={group => <a href={`#dept-${group.groupId}`}>{group.groupId}</a>}
        />,
      );
      expect(screen.getByRole('link', { name: '101' })).toHaveAttribute('href', '#dept-101');
      expect(headings(container)).toHaveLength(3);
    });

    it("passes the group's index to renderGroupHeading", () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groups={departmentGroups}
          renderGroupHeading={(group, index) => `${index + 1}. ${group.groupId}`}
        />,
      );
      expect(headings(container).map(h => h.textContent)).toEqual(['1. 101', '2. 102', '3. 103']);
    });

    it('sorts rows within their groups, keeping the groups in order', async () => {
      const user = userEvent.setup();
      const { container } = render(<DataTableRowGroups />);

      await user.click(screen.getByRole('button', { name: 'Name' }));
      await user.click(screen.getByRole('button', { name: 'Name' }));
      const bodies = container.querySelectorAll('tbody');
      expect(namesIn(bodies[0])).toEqual(['Mary Jackson', 'Grace Hopper', 'Ada Lovelace']);
      expect(headings(container)[0]).toHaveTextContent('Engineering');
      expect(namesIn(bodies[1])).toEqual(['Alan Turing']);
    });

    it('keeps the heading of an empty group', () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groups={[...departmentGroups, { groupId: 104, items: [] }]}
          renderGroupHeading={group => `Group ${group.groupId}`}
        />,
      );
      const last = Array.from(container.querySelectorAll('tbody')).at(-1)!;
      expect(last.querySelectorAll('tr')).toHaveLength(1);
      expect(last).toHaveTextContent('Group 104');
    });

    it('shows the empty state when no group has rows', () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          emptyState="Nobody here"
          getGroupRows={group => group.items}
          groups={[{ groupId: 1, items: [] as Person[] }]}
          renderGroupHeading={group => group.groupId}
        />,
      );
      expect(screen.getByText('Nobody here')).toBeInTheDocument();
      expect(headings(container)).toHaveLength(0);
    });

    it('styles the headings as stacked bars, not cards', () => {
      const { container } = render(<DataTableRowGroupsStacked />);
      const heading = headings(container)[0];
      expect(heading).toHaveClass('max-md:block', 'max-md:border-t-4');
      expect(heading.parentElement).not.toHaveClass('vero-table-row');
    });

    it('adds groupHeadingClassName to every heading, over its own classes', () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groupHeadingClassName="bg-muted text-center"
          groups={departmentGroups}
          renderGroupHeading={group => group.groupId}
        />,
      );
      expect(headings(container)).toHaveLength(3);
      headings(container).forEach(heading => {
        expect(heading).toHaveClass('vero-table-row-group-header', 'bg-muted', 'text-center');
        expect(heading).not.toHaveClass('text-left');
      });
    });

    it('calls a groupHeadingClassName function with each group', () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groupHeadingClassName={group => (group.groupId === 102 ? 'bg-muted' : undefined)}
          groups={departmentGroups}
          renderGroupHeading={group => group.groupId}
        />,
      );
      expect(headings(container).map(h => h.classList.contains('bg-muted'))).toEqual([
        false,
        true,
        false,
      ]);
    });

    it("passes the group's index to a groupHeadingClassName function", () => {
      const { container } = render(
        <DataTable
          caption="Employees"
          columns={personColumns}
          getGroupRows={group => group.items}
          groupHeadingClassName={(_group, index) => (index === 0 ? 'bg-muted' : undefined)}
          groups={departmentGroups}
          renderGroupHeading={group => group.groupId}
        />,
      );
      expect(headings(container).map(h => h.classList.contains('bg-muted'))).toEqual([
        true,
        false,
        false,
      ]);
    });

    it('rejects data and groups together', () => {
      render(
        // @ts-expect-error -- pass either `data` or `groups`, not both
        <DataTable
          caption="Employees"
          columns={personColumns}
          data={people}
          getGroupRows={(group: DepartmentGroup) => group.items}
          groups={departmentGroups}
          renderGroupHeading={() => 'Group'}
        />,
      );
      expect(screen.getByRole('table')).toBeInTheDocument();
    });
  });

  describe('explicit header associations', () => {
    /** The text of every header a cell's `headers` attribute points at. */
    const headersOf = (cell: HTMLElement) =>
      (cell.getAttribute('headers') ?? '')
        .split(' ')
        .filter(Boolean)
        .map(id => document.getElementById(id)?.textContent?.trim());
    const cellIn = (row: HTMLElement, name: RegExp) => within(row).getByRole('cell', { name });

    it('lists the group, column and row headers on each grouped cell', () => {
      render(<DataTableRowGroups />);
      const row = screen.getByRole('rowheader', { name: 'Ada Lovelace' }).closest('tr')!;
      expect(headersOf(cellIn(row, /London/))).toEqual([
        'Engineering (3 people)',
        'Location',
        'Ada Lovelace',
      ]);
    });

    it('lists the group and column headers on a row header, but not itself', () => {
      render(<DataTableRowGroups />);
      const ada = screen.getByRole('rowheader', { name: 'Ada Lovelace' });
      expect(ada).toHaveAttribute('id');
      expect(headersOf(ada)).toEqual(['Engineering (3 people)', 'Name']);
    });

    it('lists every level of a grouped column, outermost first', () => {
      render(<DataTable caption="Team roster" columns={groupedPersonColumns} data={people} />);
      const row = screen.getByRole('rowheader', { name: 'Ada Lovelace' }).closest('tr')!;
      expect(headersOf(cellIn(row, /Engineer/))).toEqual(['Employment', 'Role', 'Ada Lovelace']);
    });

    it('leaves simple tables to scope alone', () => {
      const { container } = render(
        <DataTable caption="Team roster" columns={personColumns} data={people} />,
      );
      expect(container.querySelector('[headers]')).toBeNull();
      expect(container.querySelector('th[id], td[id]')).toBeNull();
    });

    it('keeps ids unique across tables on the same page', () => {
      const { container } = render(
        <>
          <DataTableRowGroups />
          <DataTableRowGroups />
        </>,
      );
      const ids = Array.from(container.querySelectorAll('[id]')).map(el => el.id);
      expect(new Set(ids).size).toBe(ids.length);
      // And every reference resolves to a header in the cell's own table.
      container.querySelectorAll<HTMLElement>('[headers]').forEach(cell => {
        const table = cell.closest('table');
        for (const id of cell.getAttribute('headers')!.split(' ')) {
          expect(document.getElementById(id)?.closest('table')).toBe(table);
        }
      });
    });

    it('keeps each cell pointing at its own row after sorting', async () => {
      const user = userEvent.setup();
      render(<DataTableRowGroups />);
      await user.click(screen.getByRole('button', { name: 'Name' }));
      await user.click(screen.getByRole('button', { name: 'Name' }));

      const row = screen.getByRole('rowheader', { name: 'Mary Jackson' }).closest('tr')!;
      expect(headersOf(cellIn(row, /Hampton/))).toEqual([
        'Engineering (3 people)',
        'Location',
        'Mary Jackson',
      ]);
    });
  });

  describe('stacked mode', () => {
    const labelOf = (cell: HTMLElement) =>
      cell.querySelector('.vero-table-stacked-label')?.textContent ?? null;

    it('labels every body cell with its column header', () => {
      render(
        <DataTable
          caption="Team roster"
          columns={personColumns}
          data={people}
          responsive="stack"
        />,
      );
      expect(labelOf(screen.getByRole('rowheader', { name: /Ada Lovelace/ }))).toBe('Name');
      expect(labelOf(screen.getByRole('cell', { name: /Researcher/ }))).toBe('Role');
    });

    it('prefers meta.stackedLabel over the column header', () => {
      const columns: DataTableColumnDef<Person>[] = [
        { accessorKey: 'name', header: 'Name', meta: { isRowHeader: true } },
        { accessorKey: 'role', header: 'Role', meta: { stackedLabel: 'Job title' } },
      ];
      render(
        <DataTable caption="Team roster" columns={columns} data={people} responsive="stack" />,
      );
      expect(labelOf(screen.getByRole('cell', { name: /Researcher/ }))).toBe('Job title');
    });

    it('applies the card-heading classes for stackedStyle="headers"', () => {
      render(
        <DataTable
          caption="Team roster"
          columns={personColumns}
          data={people}
          responsive="stack"
          stackedStyle="headers"
        />,
      );
      expect(screen.getByRole('cell', { name: /Researcher/ })).toHaveClass('max-md:first:text-lg');
    });

    it('does not render labels when not stacked', () => {
      render(<DataTable caption="Team roster" columns={personColumns} data={people} />);
      expect(labelOf(screen.getByRole('cell', { name: 'Researcher' }))).toBeNull();
    });
  });

  // These are compile-time checks: `npm run type-check` fails if they regress.
  describe('column typing', () => {
    it('accepts plain TanStack ColumnDef arrays', () => {
      const columns: ColumnDef<Person, unknown>[] = [{ accessorKey: 'name', header: 'Name' }];
      render(<DataTable caption="Team roster" columns={columns} data={people} />);
      expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
    });

    it('accepts createColumnHelper output', () => {
      const helper = createColumnHelper<Person>();
      const columns = [
        helper.accessor('name', { header: 'Name' }),
        helper.accessor('salary', { header: 'Salary' }),
      ];
      render(<DataTable caption="Team roster" columns={columns} data={people} />);
      expect(screen.getByRole('columnheader', { name: 'Salary' })).toBeInTheDocument();
    });

    it('type-checks DataTable options on meta', () => {
      const columns: DataTableColumnDef<Person>[] = [
        { accessorKey: 'name', header: 'Name', meta: { isRowHeader: true } },
        // @ts-expect-error -- 'rigth' is not a valid alignment
        { accessorKey: 'salary', header: 'Salary', meta: { align: 'rigth' } },
      ];
      expect(columns).toHaveLength(2);
    });

    it('type-checks meta on nested group columns', () => {
      const columns: DataTableColumnDef<Person>[] = [
        {
          header: 'Pay',
          columns: [
            { accessorKey: 'salary', header: 'Salary', meta: { align: 'right' } },
            // @ts-expect-error -- 'rigth' is not a valid alignment
            { accessorKey: 'salary', header: 'Base', meta: { align: 'rigth' } },
          ],
        },
      ];
      expect(columns).toHaveLength(1);
    });

    it('type-checks inline columns passed straight to the prop', () => {
      render(
        <DataTable
          caption="Team roster"
          // @ts-expect-error -- 'rigth' is not a valid alignment
          columns={[{ accessorKey: 'salary', header: 'Salary', meta: { align: 'rigth' } }]}
          data={people}
        />,
      );
      expect(screen.getByRole('columnheader', { name: 'Salary' })).toBeInTheDocument();
    });
  });
  describe('accessible name', () => {
    it('requires a caption, aria-label or aria-labelledby in its types', () => {
      // @ts-expect-error -- a DataTable needs at least one way to be named.
      const unnamed = <DataTable columns={personColumns} data={people} />;
      const named = [
        <DataTable key="caption" caption="Team roster" columns={personColumns} data={people} />,
        <DataTable key="label" aria-label="Team roster" columns={personColumns} data={people} />,
        <DataTable
          key="labelledby"
          aria-labelledby="roster-heading"
          columns={personColumns}
          data={people}
        />,
        <DataTable
          key="both"
          aria-label="Team roster"
          caption={<strong>Team roster</strong>}
          columns={personColumns}
          data={people}
        />,
      ];
      expect(unnamed).toBeTruthy();
      expect(named).toHaveLength(4);
    });
  });

  describe('empty values', () => {
    it('shows a dash with hidden words for missing values, but keeps a real 0', () => {
      render(<DataTableEmptyValues />);
      const turing = screen.getByRole('rowheader', { name: 'Alan Turing' }).closest('tr')!;
      const cells = within(turing).getAllByRole('cell');
      expect(cells[0]).toHaveTextContent('—No value');
      expect(cells[1]).toHaveTextContent('—No value');
      expect(cells[2]).toHaveTextContent(/^0$/);
    });
  });

  describe('column classes', () => {
    it('merges meta.headerClassName and meta.cellClassName onto the cells', () => {
      render(<DataTableColumnClasses />);
      expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveClass('bg-muted');
      expect(screen.getByRole('rowheader', { name: 'Ada Lovelace' })).toHaveClass('bg-muted');
      expect(screen.getByRole('cell', { name: '$145,000' })).toHaveClass(
        'font-semibold',
        'text-primary',
        'text-right',
      );
      expect(screen.getByRole('columnheader', { name: 'Salary' })).not.toHaveClass('text-primary');
    });

    it("calls a cellClassName function with the row's data and index", () => {
      render(<DataTableColumnClasses />);
      expect(screen.getByRole('cell', { name: '$139,000' })).not.toHaveClass('text-primary');

      const columns: DataTableColumnDef<Person>[] = [
        {
          accessorKey: 'name',
          header: 'Name',
          meta: {
            isRowHeader: true,
            cellClassName: (person, index) => `${person.location.toLowerCase()}-${index}`,
          },
        },
      ];
      render(<DataTable caption="Names" columns={columns} data={people.slice(0, 2)} />);
      const names = within(screen.getByRole('table', { name: 'Names' }));
      expect(names.getByRole('rowheader', { name: 'Ada Lovelace' })).toHaveClass('london-0');
      expect(names.getByRole('rowheader', { name: 'Alan Turing' })).toHaveClass('manchester-1');
      expect(names.getByRole('columnheader', { name: 'Name' })).not.toHaveClass('london-0');
    });

    it("type-checks a cellClassName function against the column's row type", () => {
      const columns: DataTableColumnDef<Person>[] = [
        {
          accessorKey: 'name',
          header: 'Name',
          // @ts-expect-error -- Person has no `nickname`
          meta: { cellClassName: person => person.nickname },
        },
      ];
      expect(columns).toHaveLength(1);
    });

    it("applies a group column's headerClassName to the group header", () => {
      render(
        <DataTable
          aria-label="Grouped"
          columns={[
            { accessorKey: 'name', header: 'Name' },
            {
              header: 'Pay',
              meta: { headerClassName: 'group-header-class' },
              columns: [{ accessorKey: 'salary', header: 'Salary' }],
            },
          ]}
          data={[{ name: 'Ada', salary: 1 }]}
        />,
      );
      expect(screen.getByRole('columnheader', { name: 'Pay' })).toHaveClass('group-header-class');
      expect(screen.getByRole('columnheader', { name: 'Salary' })).not.toHaveClass(
        'group-header-class',
      );
    });
  });
});

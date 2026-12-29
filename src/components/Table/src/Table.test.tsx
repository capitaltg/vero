import type * as React from 'react';
import { expectNoViolations } from '@/test/utils';
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { TableColumnGroups } from '../demos/TableColumnGroups';
import { TableBasic } from '../demos/TableBasic';
import { TableRowGroups } from '../demos/TableRowGroups';
import { TableStacked } from '../demos/TableStacked';
import { TableAllBorders } from '../demos/TableAllBorders';
import { TableColumnBorders } from '../demos/TableColumnBorders';
import { TableComfortable } from '../demos/TableComfortable';
import { TableCompact } from '../demos/TableCompact';
import { TableInnerBorders } from '../demos/TableInnerBorders';
import { TableNoBorders } from '../demos/TableNoBorders';
import { TableStriped } from '../demos/TableStriped';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableRowGroupHeader,
} from './Table';

describe('Table (primitives)', () => {
  describe('Accessibility', () => {
    it('has no violations for a basic table', async () => {
      const { container } = render(<TableBasic />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with grouped column headers', async () => {
      const { container } = render(<TableColumnGroups />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with row-group sections', async () => {
      const { container } = render(<TableRowGroups />);
      expectNoViolations(await axe(container));
    });

    it.each([
      ['all borders', TableAllBorders],
      ['inner borders', TableInnerBorders],
      ['column borders', TableColumnBorders],
      ['no borders', TableNoBorders],
      ['striped rows', TableStriped],
      ['compact density', TableCompact],
      ['comfortable density', TableComfortable],
    ])('has no violations with %s', async (_, Demo) => {
      const { container } = render(<Demo />);
      expectNoViolations(await axe(container));
    });

    it('has no violations when stacked', async () => {
      const { container } = render(<TableStacked />);
      expectNoViolations(await axe(container));
    });
  });

  it('names the table with its caption', () => {
    render(<TableBasic />);
    expect(screen.getByRole('table', { name: 'Quarterly revenue' })).toBeInTheDocument();
  });

  it('renders column headers with scope="col"', () => {
    render(<TableBasic />);
    const quarter = screen.getByRole('columnheader', { name: 'Quarter' });
    expect(quarter).toHaveAttribute('scope', 'col');
  });

  it('renders row headers with scope="row"', () => {
    render(<TableBasic />);
    const q1 = screen.getByRole('rowheader', { name: 'Q1' });
    expect(q1.tagName).toBe('TH');
    expect(q1).toHaveAttribute('scope', 'row');
  });

  it('uses scope="colgroup" on spanning group headers', () => {
    render(<TableColumnGroups />);
    const firstHalf = screen.getByRole('columnheader', { name: 'First half' });
    expect(firstHalf).toHaveAttribute('scope', 'colgroup');
    expect(firstHalf).toHaveAttribute('colspan', '2');
  });

  describe('TableHead scope', () => {
    it('defaults from the section the header sits in', () => {
      render(
        <Table aria-label="Revenue">
          <TableHeader>
            <TableRow>
              <TableHead>Quarter</TableHead>
              <TableHead colSpan={2}>Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableHead>Q1</TableHead>
              <TableCell>1</TableCell>
              <TableCell>2</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableHead>Total</TableHead>
              <TableCell>1</TableCell>
              <TableCell>2</TableCell>
            </TableRow>
          </TableFooter>
        </Table>,
      );
      expect(screen.getByText('Quarter')).toHaveAttribute('scope', 'col');
      expect(screen.getByText('Revenue')).toHaveAttribute('scope', 'colgroup');
      expect(screen.getByText('Q1')).toHaveAttribute('scope', 'row');
      expect(screen.getByText('Total')).toHaveAttribute('scope', 'row');
    });

    it('lets an explicit scope win', () => {
      render(
        <Table aria-label="Revenue">
          <TableBody>
            <TableRow>
              <TableHead scope="col">Quarter</TableHead>
            </TableRow>
          </TableBody>
        </Table>,
      );
      expect(screen.getByText('Quarter')).toHaveAttribute('scope', 'col');
    });

    it('defaults to col outside any section', () => {
      render(
        <Table aria-label="Revenue">
          <tbody>
            <TableRow>
              <TableHead>Quarter</TableHead>
            </TableRow>
          </tbody>
        </Table>,
      );
      expect(screen.getByText('Quarter')).toHaveAttribute('scope', 'col');
    });
  });

  describe('TableRowGroupHeader', () => {
    it('renders a full-width rowgroup heading row', () => {
      const { container } = render(<TableRowGroups />);
      const heading = screen.getByText('Engineering');
      expect(heading.tagName).toBe('TH');
      expect(heading).toHaveAttribute('scope', 'rowgroup');
      expect(heading).toHaveAttribute('colspan', '3');
      expect(container.querySelector('tbody tr')).toContainElement(heading);
    });

    it('is unshaded, with a top rule under grid lines and room above it under row lines', () => {
      const heading = (props: React.ComponentProps<typeof Table>) => {
        const { unmount } = render(
          <Table aria-label="Employees" {...props}>
            <TableBody>
              <TableRowGroupHeader colSpan={1}>Engineering</TableRowGroupHeader>
            </TableBody>
          </Table>,
        );
        const classes = screen.getByText('Engineering').className;
        unmount();
        return classes;
      };
      expect(heading({})).not.toContain('bg-muted');
      expect(heading({})).toContain('pt-5');
      expect(heading({ borders: 'all' })).toContain('border-t-2');
    });

    it('does not shift the stripes or count as a card', () => {
      render(
        <Table striped aria-label="Employees" responsive="stack">
          <TableBody>
            <TableRowGroupHeader colSpan={1}>Engineering</TableRowGroupHeader>
            <TableRow>
              <TableCell label="Name">Ada</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const row = screen.getByText('Engineering').parentElement;
      expect(row).not.toHaveClass('vero-table-row', 'max-md:border-b-4');
      const stripe = 'md:[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200';
      expect(row).not.toHaveClass(stripe);
      expect(screen.getByRole('cell', { name: /Ada/ }).parentElement).toHaveClass(stripe);
    });
  });

  describe('stacked mode', () => {
    const labelOf = (cell: HTMLElement) =>
      cell.querySelector('.vero-table-stacked-label')?.textContent ?? null;

    it('separates cards with a primary-400 rule, primary-300 in dark mode', () => {
      render(
        <Table aria-label="Employees" responsive="stack">
          <TableBody>
            <TableRowGroupHeader colSpan={1}>Engineering</TableRowGroupHeader>
            <TableRow>
              <TableCell label="Name">Ada</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const row = screen.getByRole('cell', { name: /Ada/ }).parentElement;
      expect(row).toHaveClass(
        'max-md:border-b-4',
        'max-md:border-primary-400',
        'dark:max-md:border-primary-300',
      );
      // Only the top rule is colored; the heading's bottom line stays light.
      expect(screen.getByText('Engineering')).toHaveClass(
        'max-md:border-t-4',
        'max-md:border-t-primary-400',
        'dark:max-md:border-t-primary-300',
        // A later group's heading relies on the previous card's rule instead.
        'max-md:[tbody+tbody>tr>&]:border-t-0',
      );
    });

    it('renders each cell label above its value', () => {
      render(<TableStacked />);
      const revenue = screen.getByRole('cell', { name: /\$1\.2M/ });
      expect(labelOf(revenue)).toBe('Revenue');
      expect(revenue.firstElementChild).toHaveClass('vero-table-stacked-label');
      expect(labelOf(screen.getByRole('rowheader', { name: /Q1/ }))).toBe('Quarter');
    });

    it('renders rich label content', () => {
      render(
        <Table aria-label="Employees" responsive="stack">
          <TableBody>
            <TableRow>
              <TableCell label={<abbr title="Department">Dept.</abbr>}>Engineering</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      expect(screen.getByTitle('Department')).toHaveTextContent('Dept.');
    });

    it('applies the stacked classes to each part', () => {
      render(<TableStacked />);
      const table = screen.getByRole('table');
      expect(table.querySelector('thead')).toHaveClass('max-md:hidden');
      expect(screen.getAllByRole('row')[1]).toHaveClass('max-md:border-b-4');
      expect(screen.getByRole('cell', { name: /\$1\.2M/ })).toHaveClass('max-md:block');
    });

    it('follows the stack breakpoint', () => {
      render(
        <Table aria-label="Employees" responsive="stack" stackBreakpoint="lg">
          <TableBody>
            <TableRow>
              <TableCell label="Role">Engineer</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const cell = screen.getByRole('cell', { name: /Engineer/ });
      expect(cell).toHaveClass('max-lg:block');
      expect(cell).not.toHaveClass('max-md:block');
    });

    it('applies the card-heading classes for stackedStyle="headers"', () => {
      const { rerender } = render(<TableStacked />);
      const cell = () => screen.getByRole('cell', { name: /\$1\.2M/ });
      expect(cell()).not.toHaveClass('max-md:first:text-lg');

      rerender(
        <Table aria-label="Employees" responsive="stack" stackedStyle="headers">
          <TableBody>
            <TableRow>
              <TableCell label="Revenue">$1.2M</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      expect(cell()).toHaveClass('max-md:first:text-lg');
    });

    it('leaves cells without a label unlabeled', () => {
      render(
        <Table aria-label="Employees" responsive="stack">
          <TableBody>
            <TableRow>
              <TableHead colSpan={2} scope="colgroup">
                Engineering
              </TableHead>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const heading = screen.getByRole('columnheader', { name: 'Engineering' });
      expect(labelOf(heading)).toBeNull();
      expect(heading).not.toHaveClass('max-md:pb-3');
    });

    it('does not render labels or stacked classes when not stacked', () => {
      render(
        <Table aria-label="Employees">
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell label="Role">Engineer</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const cell = screen.getByRole('cell', { name: 'Engineer' });
      expect(labelOf(cell)).toBeNull();
      expect(cell).not.toHaveClass('max-md:block');
      expect(screen.getByRole('table').querySelector('thead')).not.toHaveClass('max-md:hidden');
    });

    it('does not stack the header or footer rows', () => {
      render(<TableStacked />);
      const header = screen.getByRole('columnheader', { name: 'Revenue' });
      expect(labelOf(header)).toBeNull();
      expect(header).not.toHaveClass('max-md:block');
    });

    it('does not stack a table nested inside a stacked one', () => {
      render(
        <Table aria-label="Outer" responsive="stack">
          <TableBody>
            <TableRow>
              <TableCell label="Detail">
                <Table aria-label="Inner">
                  <TableBody>
                    <TableRow>
                      <TableCell label="Inner label">Nested</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const nested = screen.getByRole('cell', { name: 'Nested' });
      expect(labelOf(nested)).toBeNull();
      expect(nested).not.toHaveClass('max-md:block');
    });
  });

  describe('cell styling', () => {
    const renderTable = (props: React.ComponentProps<typeof Table> = {}) =>
      render(
        <Table aria-label="Employees" {...props}>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell label="Role">Engineer</TableCell>
            </TableRow>
            <TableRow>
              <TableCell label="Role">Researcher</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );

    it('styles cells from the table settings', () => {
      const { rerender } = renderTable();
      expect(screen.getByRole('cell', { name: 'Engineer' })).toHaveClass(
        'border-b',
        'border-muted',
        'px-4',
      );

      rerender(
        <Table aria-label="Employees" borders="all" density="compact">
          <TableBody>
            <TableRow>
              <TableCell>Engineer</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const cell = screen.getByRole('cell', { name: 'Engineer' });
      expect(cell).toHaveClass('border', 'border-muted', 'px-3');
      expect(cell).not.toHaveClass('border-b', 'px-4');
    });

    it('sets 16px text by default and 14px when compact', () => {
      const { rerender } = renderTable();
      const table = () => screen.getByRole('table', { name: 'Employees' });
      expect(table()).toHaveClass('text-base');
      expect(table()).not.toHaveClass('text-sm');

      rerender(<Table aria-label="Employees" density="compact" />);
      expect(table()).toHaveClass('text-sm');
      expect(table()).not.toHaveClass('text-base');
    });

    it('gives comfortable tables taller cells at the default text size', () => {
      renderTable({ density: 'comfortable' });
      const cell = screen.getByRole('cell', { name: 'Engineer' });
      expect(cell).toHaveClass('px-4', 'py-4');
      expect(cell).not.toHaveClass('py-2');
      expect(screen.getByRole('table', { name: 'Employees' })).toHaveClass('text-base');
    });

    it('draws every line in the muted color, with no thicker rule under the headers', () => {
      for (const borders of ['all', 'inner', 'rows', 'columns'] as const) {
        const { unmount } = renderTable({ borders });
        expect(screen.getByRole('cell', { name: 'Engineer' })).toHaveClass('border-muted');
        const header = screen.getByRole('columnheader', { name: 'Role' });
        expect(header).toHaveClass('border-muted');
        expect(header).not.toHaveClass('border-b-2', 'border-base-500');
        unmount();
      }
    });

    it("gives sticky header cells a background so rows don't show through", () => {
      renderTable({ stickyHeader: true, responsive: 'none' });
      expect(screen.getByRole('columnheader', { name: 'Role' })).toHaveClass(
        'sticky',
        'top-0',
        'bg-background',
      );
      expect(screen.getByRole('cell', { name: 'Engineer' })).not.toHaveClass('bg-background');
    });

    it('drops the outer edge for inner borders', () => {
      renderTable({ borders: 'inner' });
      const cell = screen.getByRole('cell', { name: 'Engineer' });
      expect(cell).toHaveClass(
        'border',
        'first:border-l-0',
        'last:border-r-0',
        '[tbody:first-of-type>tr:first-child>&]:border-t-0',
        '[tbody:last-of-type>tr:last-child>&]:border-b-0',
      );
      expect(screen.getByRole('columnheader', { name: 'Role' })).toHaveClass(
        '[thead>tr:first-child>&]:border-t-0',
      );
    });

    it('draws only the lines between columns for column borders', () => {
      renderTable({ borders: 'columns' });
      const cell = screen.getByRole('cell', { name: 'Engineer' });
      expect(cell).toHaveClass('border-x', 'first:border-l-0', 'last:border-r-0');
      expect(cell).not.toHaveClass('border', 'border-b');
    });

    it('draws no lines for borders="none"', () => {
      renderTable({ borders: 'none' });
      expect(screen.getByRole('cell', { name: 'Engineer' })).toHaveClass('border-0');
      expect(screen.getByRole('columnheader', { name: 'Role' })).not.toHaveClass('border-b-2');
    });

    it('drops side lines on stacked cards unless every cell is bordered', () => {
      const { rerender } = renderTable({ borders: 'inner', responsive: 'stack' });
      expect(screen.getByRole('cell', { name: /Engineer/ })).toHaveClass('max-md:border-x-0');

      rerender(
        <Table aria-label="Employees" borders="all" responsive="stack">
          <TableBody>
            <TableRow>
              <TableCell label="Role">Engineer</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      expect(screen.getByRole('cell', { name: /Engineer/ })).not.toHaveClass('max-md:border-x-0');
    });

    it("lets a cell's own classes override the base styling", () => {
      renderTable();
      const header = screen.getByRole('columnheader', { name: 'Role' });
      expect(header).toHaveClass('text-right');
      expect(header).not.toHaveClass('text-left');
    });

    it('stripes body rows, only above the breakpoint when stacked', () => {
      const { rerender } = renderTable({ striped: true });
      expect(screen.getByRole('cell', { name: /Engineer/ }).parentElement).toHaveClass(
        '[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200',
        '[tr:where(.dark_&:nth-child(even_of_.vero-table-row))]:bg-muted',
      );
      const headerRow = screen.getByRole('columnheader', { name: 'Role' }).parentElement;
      expect(headerRow?.className).not.toContain('bg-base-200');

      rerender(
        <Table striped aria-label="Employees" responsive="stack">
          <TableBody>
            <TableRow>
              <TableCell label="Role">Engineer</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const row = screen.getByRole('cell', { name: /Engineer/ }).parentElement;
      expect(row).toHaveClass('md:[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200');
      expect(row).not.toHaveClass('[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200');
    });

    it("does not pass a table's settings to a table nested inside it", () => {
      render(
        <Table striped aria-label="Outer" borders="all" density="compact">
          <TableBody>
            <TableRow>
              <TableCell>
                <Table aria-label="Inner">
                  <TableBody>
                    <TableRow>
                      <TableCell>Nested</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const nested = screen.getByRole('cell', { name: 'Nested' });
      expect(nested).toHaveClass('border-b', 'border-muted', 'px-4');
      expect(nested).not.toHaveClass('px-3', 'border');
    });
  });

  describe('accessible name warning', () => {
    const unnamedWarnings = (warn: { mock: { calls: unknown[][] } }) =>
      warn.mock.calls.filter(([message]) => String(message).includes('no accessible name'));

    afterEach(() => vi.restoreAllMocks());

    it('warns when a table has no caption, aria-label or aria-labelledby', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      render(
        <Table responsive="none">
          <TableBody>
            <TableRow>
              <TableCell>$1.2M</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      expect(unnamedWarnings(warn)).toHaveLength(1);
    });

    it('accepts a composed TableCaption, even a hidden one', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      render(
        <Table responsive="none">
          <TableCaption>Quarterly revenue</TableCaption>
        </Table>,
      );
      expect(unnamedWarnings(warn)).toHaveLength(0);
    });

    it('accepts aria-labelledby only when it points at text', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      const { unmount } = render(<Table aria-labelledby="missing-heading" responsive="none" />);
      expect(unnamedWarnings(warn)).toHaveLength(1);
      unmount();

      render(
        <>
          <h2 id="revenue-heading">Quarterly revenue</h2>
          <Table aria-labelledby="revenue-heading" responsive="none" />
        </>,
      );
      expect(unnamedWarnings(warn)).toHaveLength(1);
    });
  });

  describe('caption', () => {
    it('renders the caption prop as the first child of the table', () => {
      render(<TableBasic />);
      const table = screen.getByRole('table', { name: 'Quarterly revenue' });
      expect(table.firstElementChild?.tagName).toBe('CAPTION');
      expect(table.firstElementChild).toHaveTextContent('Quarterly revenue');
    });

    it('hides the caption on screen by default, keeping it as the accessible name', () => {
      render(
        <Table caption="Quarterly revenue" responsive="none">
          <TableBody>
            <TableRow>
              <TableCell>$1.2M</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const caption = screen.getByRole('table', { name: 'Quarterly revenue' }).firstElementChild;
      expect(caption).toHaveClass('sr-only');
    });

    it('shows the caption with showCaption', () => {
      render(
        <Table showCaption caption="Quarterly revenue" responsive="none">
          <TableBody>
            <TableRow>
              <TableCell>$1.2M</TableCell>
            </TableRow>
          </TableBody>
        </Table>,
      );
      const caption = screen.getByRole('table', { name: 'Quarterly revenue' }).firstElementChild;
      expect(caption).not.toHaveClass('sr-only');
    });

    it('shows a composed TableCaption only when visible', () => {
      const { rerender } = render(
        <Table aria-label="Revenue" responsive="none">
          <TableCaption>Quarterly revenue</TableCaption>
        </Table>,
      );
      expect(screen.getByText('Quarterly revenue')).toHaveClass('sr-only');

      rerender(
        <Table aria-label="Revenue" responsive="none">
          <TableCaption visible>Quarterly revenue</TableCaption>
        </Table>,
      );
      expect(screen.getByText('Quarterly revenue')).not.toHaveClass('sr-only');
    });
  });
});

import { tw } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import type { TableStackBreakpoint } from './types';

/**
 * USWDS-inspired styling for the `<table>` root: only what belongs to the table
 * itself. Rows, cells and the caption style themselves (see
 * {@link tableCellVariants}), reading the table's settings from context, so the
 * look never leaks into a table nested inside a cell and every class on a cell
 * carries the same weight as a consumer's own.
 *
 * Colors use theme-adaptive tokens where possible (`muted`, `foreground`) so
 * the table works in the default, `.dark`, and `.theme-uswds` themes. Table
 * lines use `muted`, which is the same light gray in the default and USWDS
 * themes and a dark gray in `.dark` (`--input` is a dark form-border gray under
 * USWDS). Stacked mode's heavier card separators use `primary-400` (the USWDS
 * primary blue), stepping up to `primary-300` in `.dark`, where `primary-400`
 * is too dark to see well; the base and primary scales don't change by theme.
 *
 * Note: those tokens are raw `var(--token)` colors, so Tailwind cannot apply an
 * opacity modifier to them — `bg-muted/40` compiles to nothing at all. Use the
 * flat token (`bg-muted`) rather than a tinted one.
 */
export const tableVariants = cva(
  tw`vero-table w-full border-collapse text-left align-top text-base text-foreground`,
  {
    variants: {
      borders: {
        all: '',
        inner: '',
        rows: '',
        columns: '',
        none: '',
      },
      striped: {
        true: '',
        false: '',
      },
      density: {
        default: '',
        compact: tw`text-sm`,
        comfortable: '',
      },
      /**
       * Pins the header row to the top of the viewport while the body scrolls
       * past it (USWDS `usa-table--sticky-header`). Sticky cells need
       * `border-separate` so their borders travel with them instead of being
       * collapsed into the neighbouring cell.
       */
      stickyHeader: {
        true: tw`border-separate border-spacing-0`,
        false: '',
      },
    },
    compoundVariants: [
      // border-collapse: separate drops the table's own outer edge, so a
      // fully bordered sticky table draws it back on the <table> itself.
      { stickyHeader: true, borders: 'all', class: tw`border border-muted` },
    ],
    defaultVariants: {
      borders: 'rows',
      striped: false,
      density: 'default',
      stickyHeader: false,
    },
  },
);

/** The `<caption>`'s own styling. */
export const tableCaptionClasses = tw`mb-3 text-left text-base font-bold text-foreground`;

/**
 * Styling for a `<th>` or `<td>`, driven by the table's settings and the
 * section the cell sits in. Later classes win where two conflict (`cn` merges
 * them), so the compound variants refine the base ones.
 *
 * Striping isn't here: it depends on whether the table stacks, so the cell
 * picks {@link tableStripeClass} or a breakpoint-scoped stripe itself.
 */
export const tableCellVariants = cva('', {
  variants: {
    kind: {
      th: tw`text-left align-bottom font-bold`,
      td: tw`align-top`,
    },
    section: {
      head: '',
      body: '',
      foot: '',
    },
    /**
     * Which lines the table draws. `inner` is `all` without the table's outer
     * edge: the cells along each edge drop that side. The tables collapse their
     * borders, where a drawn line beats a missing one, so dropping a side never
     * hides a line the neighbouring cell draws (a header row's rule, or the
     * line beside a cell that spans rows).
     */
    borders: {
      all: tw`border border-muted`,
      inner: tw`border border-muted first:border-l-0 last:border-r-0
      [tbody:first-of-type>tr:first-child>&]:border-t-0
      [tbody:last-of-type>tr:last-child>&]:border-b-0 [tfoot>tr:last-child>&]:border-b-0
      [thead>tr:first-child>&]:border-t-0`,
      rows: tw`border-0`,
      columns: tw`border-0 border-x border-muted first:border-l-0 last:border-r-0`,
      none: tw`border-0`,
    },
    density: {
      // Rows about 28px (compact, 14px text), 40px (default) and 56px
      // (comfortable). Default and compact match USWDS's `usa-table` and
      // `usa-table--compact` padding.
      default: tw`px-4 py-2`,
      compact: tw`px-3 py-1`,
      comfortable: tw`px-4 py-4`,
    },
    stickyHeader: {
      true: tw`border-l-0 border-t-0 last:border-r-0`,
      false: '',
    },
  },
  compoundVariants: [
    { kind: 'th', section: 'head', class: tw`text-foreground` },
    { kind: 'th', section: 'body', class: tw`align-middle` },
    // rows (USWDS `usa-table--borderless`): a line under the headers and
    // under every body row.
    { borders: 'rows', section: 'body', class: tw`border-b border-muted` },
    { borders: 'rows', kind: 'th', section: 'head', class: tw`border-b border-muted` },
    // Header cells have no fill, so a sticky one paints the page background to
    // cover the rows scrolling under it. Pass a `className` on the cells (or
    // `meta.headerClassName`) to match a container with another background.
    {
      stickyHeader: true,
      kind: 'th',
      section: 'head',
      class: tw`sticky top-0 z-10 bg-background`,
    },
    { stickyHeader: true, section: 'body', class: tw`[tr:last-child>&]:border-b-0` },
  ],
  defaultVariants: {
    borders: 'rows',
    density: 'default',
    stickyHeader: false,
  },
});

/**
 * Tints every other body row for `striped` tables. Rows are
 * counted with `nth-child(even of .vero-table-row)`, so a group's heading row
 * ({@link tableRowGroupHeaderVariants}) doesn't shift the stripes, and each group
 * starts unstriped.
 *
 * The tint is `base-200`, the same light gray as USWDS's stripe
 * (`base-lightest`). The base colors don't change in dark mode, so `.dark`
 * uses `muted` instead.
 *
 * The tint sits on the `<tr>`, inside `:where()`, so it's weaker than any class:
 * a background on the row or on one of its cells shows instead of the stripe.
 */
export const tableStripeClass = tw`[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200
[tr:where(.dark_&:nth-child(even_of_.vero-table-row))]:bg-muted`;

/**
 * A group heading's own styling, on top of the body `<th>` classes from
 * {@link tableCellVariants}: bold text across the full width. With grid lines a
 * thicker top rule marks where each group starts; with `rows` or `none`, extra
 * room above it does. Stacked mode swaps the top rule for the card rule.
 */
export const tableRowGroupHeaderVariants = cva(tw`text-left align-middle font-bold`, {
  variants: {
    borders: {
      all: tw`border-t-2 border-t-muted`,
      inner: tw`border-t-2 border-t-muted`,
      columns: tw`border-t-2 border-t-muted`,
      rows: tw`pt-5`,
      none: tw`pt-5`,
    },
  },
  defaultVariants: { borders: 'rows' },
});

/** Classes each primitive applies to itself while its table is stacked. */
export interface TableStackClasses {
  /** `<thead>`: hidden — each cell carries its own label instead. */
  header: string;
  /** Body `<tr>`: each row becomes a card, closed by a heavy bottom rule. */
  row: string;
  /** Every body cell (`<td>` and row-header `<th>`). */
  cell: string;
  /**
   * The `striped` tint for a body `<tr>`, scoped to at and above the breakpoint so a card never
   * carries a stripe — and so there is nothing for the card heading to undo.
   */
  stripe: string;
  /** A body cell that renders a stacked label. */
  labelledCell: string;
  /** The label element rendered above a cell's value. */
  label: string;
  /** Extra classes on body cells for `stackedStyle="headers"`. */
  headingCell: string;
  /** Extra classes on labels for `stackedStyle="headers"`. */
  headingLabel: string;
  /**
   * A group's heading (`TableRowGroupHeader`): a full-width bar opened by the
   * same heavy rule that separates cards. Later groups drop that rule, since the
   * previous group's last card already ends with it.
   */
  rowGroupHeader: string;
  /**
   * Body cells when `borders` isn't `all`: drops the side lines, which would
   * otherwise leave stray edges on some cells of a card.
   */
  sidelessCell: string;
}

/**
 * Card/stacked reflow for `responsive="stack"`. `Table` shares its stacked
 * settings through context and each primitive applies its own slice of these
 * classes, so the rules only reach the table they belong to — a nested table
 * is unaffected. Everything is gated behind `max-*` (max-width) variants so it
 * applies ONLY below the breakpoint, leaving the normal grid untouched at and
 * above it.
 *
 * These are the USWDS `usa-table--stacked` / `usa-table--stacked-header` rules,
 * restated as utilities (Prettier sorts the class strings, so read them here):
 *
 * 1. `thead` is hidden — each cell carries its own label instead.
 * 2. Each row becomes a card, separated by a heavy bottom rule on the `<tr>`.
 * 3. Cells become full-width blocks; their bottom grid line and the row's stripe
 *    are dropped so the remaining side borders read as the card's edges. (Forcing
 *    `text-left` is ours, not USWDS's: a right-aligned value reads as detached
 *    from the label sitting above it.)
 * 4. The seam between cards: the first cell of a row loses its top rule, and
 *    the very first cell gets the same heavy rule that closes each card.
 * 5. A cell's `label` renders above its value as a bold label. USWDS draws it
 *    with `content: attr(data-label)`; here it is a real element, so it can
 *    hold any React content.
 * 6. With `stackedStyle="headers"` (USWDS `usa-table--stacked-header`) the
 *    first cell of each card becomes the card's heading and drops its label.
 *
 * These sit beside the base cell classes from {@link tableCellVariants} at the
 * same weight, and Tailwind emits `max-*` utilities after unprefixed ones, so
 * below the breakpoint they win by source order alone.
 *
 * The three breakpoints are spelled out because Tailwind only generates classes
 * it can find as literal strings in the source.
 */
export const tableStackClasses: Record<TableStackBreakpoint, TableStackClasses> = {
  sm: {
    header: tw`max-sm:hidden`,
    row: tw`max-sm:border-0 max-sm:border-b-4 max-sm:border-primary-400
    dark:max-sm:border-primary-300`,
    cell: tw`max-sm:block max-sm:w-full max-sm:border-b-0 max-sm:text-left max-sm:first:border-t-0
    max-sm:[tr:first-child>&]:first:border-t-4 max-sm:[tr:first-child>&]:first:border-t-primary-400
    dark:max-sm:[tr:first-child>&]:first:border-t-primary-300`,
    stripe: tw`sm:[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200
    sm:[tr:where(.dark_&:nth-child(even_of_.vero-table-row))]:bg-muted`,
    labelledCell: tw`max-sm:pb-3`,
    label: tw`hidden pb-1 font-bold max-sm:block`,
    headingCell: tw`max-sm:first:px-4 max-sm:first:py-3 max-sm:first:text-lg max-sm:first:font-bold`,
    headingLabel: tw`max-sm:[tr>:first-child>&]:hidden`,
    rowGroupHeader: tw`max-sm:block max-sm:w-full max-sm:border-t-4 max-sm:border-t-primary-400
    dark:max-sm:border-t-primary-300 max-sm:[tbody+tbody>tr>&]:border-t-0`,
    sidelessCell: tw`max-sm:border-x-0`,
  },
  md: {
    header: tw`max-md:hidden`,
    row: tw`max-md:border-0 max-md:border-b-4 max-md:border-primary-400
    dark:max-md:border-primary-300`,
    cell: tw`max-md:block max-md:w-full max-md:border-b-0 max-md:text-left max-md:first:border-t-0
    max-md:[tr:first-child>&]:first:border-t-4 max-md:[tr:first-child>&]:first:border-t-primary-400
    dark:max-md:[tr:first-child>&]:first:border-t-primary-300`,
    stripe: tw`md:[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200
    md:[tr:where(.dark_&:nth-child(even_of_.vero-table-row))]:bg-muted`,
    labelledCell: tw`max-md:pb-3`,
    label: tw`hidden pb-1 font-bold max-md:block`,
    headingCell: tw`max-md:first:px-4 max-md:first:py-3 max-md:first:text-lg max-md:first:font-bold`,
    headingLabel: tw`max-md:[tr>:first-child>&]:hidden`,
    rowGroupHeader: tw`max-md:block max-md:w-full max-md:border-t-4 max-md:border-t-primary-400
    dark:max-md:border-t-primary-300 max-md:[tbody+tbody>tr>&]:border-t-0`,
    sidelessCell: tw`max-md:border-x-0`,
  },
  lg: {
    header: tw`max-lg:hidden`,
    row: tw`max-lg:border-0 max-lg:border-b-4 max-lg:border-primary-400
    dark:max-lg:border-primary-300`,
    cell: tw`max-lg:block max-lg:w-full max-lg:border-b-0 max-lg:text-left max-lg:first:border-t-0
    max-lg:[tr:first-child>&]:first:border-t-4 max-lg:[tr:first-child>&]:first:border-t-primary-400
    dark:max-lg:[tr:first-child>&]:first:border-t-primary-300`,
    stripe: tw`lg:[tr:where(&:nth-child(even_of_.vero-table-row))]:bg-base-200
    lg:[tr:where(.dark_&:nth-child(even_of_.vero-table-row))]:bg-muted`,
    labelledCell: tw`max-lg:pb-3`,
    label: tw`hidden pb-1 font-bold max-lg:block`,
    headingCell: tw`max-lg:first:px-4 max-lg:first:py-3 max-lg:first:text-lg max-lg:first:font-bold`,
    headingLabel: tw`max-lg:[tr>:first-child>&]:hidden`,
    rowGroupHeader: tw`max-lg:block max-lg:w-full max-lg:border-t-4 max-lg:border-t-primary-400
    dark:max-lg:border-t-primary-300 max-lg:[tbody+tbody>tr>&]:border-t-0`,
    sidelessCell: tw`max-lg:border-x-0`,
  },
};

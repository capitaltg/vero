import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as d}from"./index-DL7Mpk60.js";import{M as c,D as h,C as p,a as x}from"./index-BkeyhmAI.js";import{D as u,a as r,b as j,c as t,d as m,e as g,f as b,g as a,h as y,i as w}from"./DocsLayout-DKqw9UMq.js";import{D as o,P as i,a as f}from"./DataTable.stories-C6IiqduT.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Dc6QYzj1.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./Table-It4vtU0w.js";import"./experimental-VNRjj4Pl.js";import"./index-wr67L2tu.js";import"./index-CBgW3S2s.js";import"./chevrons-up-down-CPJXHd7n.js";function l(n){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...d(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:o}),`
`,e.jsx(s.h1,{id:"datatable",children:"DataTable"}),`
`,e.jsx(h,{of:o}),`
`,e.jsx(u,{}),`
`,e.jsxs(r,{id:"try-it",intro:"Change the values below to see how the table responds.",title:"Try it",children:[e.jsx(p,{of:i}),e.jsx(x,{of:i})]}),`
`,e.jsxs(r,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use DataTable instead of composing a Table, and how to set one up. The"," ",e.jsx(s.a,{href:"?path=/docs/data-display-table--docs#guidance",children:"Table guidance"})," on making tables easy to read applies here too."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(j,{children:[e.jsx(t,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"For rows of data with the same fields"}),`, such as API results, where you can describe the
columns once.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When people need to sort"}),", or the rows come in groups."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"For tables with grouped headers or row groups"}),`, where DataTable writes the header markup that
screen readers need for you.`]}),`
`]})}),e.jsx(t,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Small, static or bespoke tables:"})," compose a ",e.jsx(s.a,{href:"?path=/docs/data-display-table--docs",children:"Table"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mixing in Table parts:"}),` don't. Customize a DataTable through its own options instead: each
column's `,e.jsx(s.code,{children:"cell"})," renderer and ",e.jsx(s.code,{children:"meta"}),", and the ",e.jsx(s.code,{children:"caption"}),", ",e.jsx(s.code,{children:"footer"})," and ",e.jsx(s.code,{children:"emptyState"})," props."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Data that isn't tabular"}),`, page layout or long text: see the
`,e.jsx(s.a,{href:"?path=/docs/data-display-table--docs#guidance",children:"Table guidance"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Editing, selecting rows, filtering or paging:"})," DataTable doesn't do these yet."]}),`
`]})})]}),e.jsx(m,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mark the row header column."}),` When one column identifies each row, such as a name, set
`,e.jsx(s.code,{children:"meta: { isRowHeader: true }"})," on it."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Right-align numbers"})," with ",e.jsx(s.code,{children:"meta: { align: 'right' }"}),`, and format values in the column's
`,e.jsx(s.code,{children:"cell"})," renderer, such as currency or dates."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Type your columns"})," as ",e.jsx(s.code,{children:"DataTableColumnDef<T>[]"})," to get autocomplete and checking on ",e.jsx(s.code,{children:"meta"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Sort when the order matters to people"}),", such as by name or amount, with ",e.jsx(s.code,{children:"enableSorting"}),`.
Give sortable columns plain-text headers. Start with a useful order using `,e.jsx(s.code,{children:"initialSorting"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Choose a narrow-screen plan."}),` Keep the default horizontal scroll for wide numeric tables,
and use `,e.jsx(s.code,{children:'responsive="stack"'}),` for directories and record-style data. Don't stack a table people
need to sort: the header row and its sort buttons are hidden while it's stacked.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Write a helpful empty state."}),` Say why there are no rows and what to do next, rather than
the default "No data available".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Decide how missing values look."}),` A missing value renders empty. Show a placeholder from the
column's `,e.jsx(s.code,{children:"cell"}),` renderer where an empty cell could be mistaken for an error, as in the Empty
Values example.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep group headings short."})," ",e.jsx(s.code,{children:"renderGroupHeading"}),` takes any content; a name and a count is
usually enough.`]}),`
`]})]}),`
`,e.jsx(r,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(g,{})}),`
`,e.jsxs(r,{id:"accessibility",intro:"What DataTable handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(b,{children:[e.jsx(a,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"It renders through the Table parts"}),`, so it gets everything listed under
`,e.jsx(s.a,{href:"?path=/docs/data-display-table--docs#accessibility",children:"Table's accessibility"}),`: a native table,
a hidden caption that names it, a keyboard-reachable scroll region and stacked cards that keep
their cell structure.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Headers are associated with their cells."})," Column headers get ",e.jsx(s.code,{children:'scope="col"'}),`, spanning group
headers `,e.jsx(s.code,{children:'scope="colgroup"'})," with the right ",e.jsx(s.code,{children:"colSpan"}),`, and the column marked
`,e.jsx(s.code,{children:"meta.isRowHeader"})," renders ",e.jsx(s.code,{children:'<th scope="row">'}),`. Each row group's heading is a
`,e.jsx(s.code,{children:'<th scope="rowgroup">'})," that heads every row in its ",e.jsx(s.code,{children:"<tbody>"}),`. The empty corner cells that keep
grouped columns aligned are `,e.jsx(s.code,{children:"aria-hidden"}),", not empty headers."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Complex tables also spell out each cell's headers."}),` When the table has row groups or grouped
columns, every header gets an `,e.jsx(s.code,{children:"id"})," and every body cell a ",e.jsx(s.code,{children:"headers"}),` attribute listing its group,
every level of its column, and its row header. Screen readers support `,e.jsx(s.code,{children:'scope="rowgroup"'}),` and
`,e.jsx(s.code,{children:'scope="colgroup"'})," unevenly; ",e.jsx(s.code,{children:"headers"})," doesn't depend on them."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A name is required."})," The types require a ",e.jsx(s.code,{children:"caption"}),", ",e.jsx(s.code,{children:"aria-labelledby"})," or ",e.jsx(s.code,{children:"aria-label"}),`, and in
development the table warns in the console when it renders with no accessible name.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Sortable headers are buttons."})," Each is a ",e.jsx(s.code,{children:"<button>"})," inside the ",e.jsx(s.code,{children:"<th>"}),`, named by the header
text; the arrow icons are hidden from screen readers. The `,e.jsx(s.code,{children:"<th>"})," carries ",e.jsx(s.code,{children:"aria-sort"}),`
(`,e.jsx(s.code,{children:"ascending"}),", ",e.jsx(s.code,{children:"descending"})," or ",e.jsx(s.code,{children:"none"}),`), and each change is announced through a polite live
region, such as "Sorted by Role, ascending". The initial sort isn't announced on load.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keyboard:"})," Tab reaches each sort button, and Enter or Space changes the sort."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus is visible"}),` on the sort buttons: a 3px ring outside a 3px white gap, 3.2:1 against the
gap, and a system-colored outline in forced colors.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Stacked cards are labelled for you."}),` Each cell's label comes from its column header, or
`,e.jsx(s.code,{children:"meta.stackedLabel"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"}),` the empty-state text is 5.1:1, and the faded icon on unsorted columns is at least
3.1:1. Sort icons stay visible in forced colors.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Tested with ",e.jsx(s.code,{children:"vitest-axe"})]}),`: a caption, sorting, grouped columns, row groups (also stacked),
stacking, card headings, empty values and the empty state.`]}),`
`]})}),e.jsx(a,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Name the table well."})," When a visible heading titles the table, point ",e.jsx(s.code,{children:"aria-labelledby"}),` at
it. Otherwise pass a `,e.jsx(s.code,{children:"caption"}),", with ",e.jsx(s.code,{children:"showCaption"}),` if nothing else on the page titles the table.
If the caption isn't plain text (JSX), also pass `,e.jsx(s.code,{children:"aria-label"})," to name the scroll region."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mark one row header column"})," with ",e.jsx(s.code,{children:"meta.isRowHeader"})," when a column identifies the row."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use plain-text headers on sortable columns."}),` When a header is JSX, the sort announcement
uses the column's id instead of its label
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/209",rel:"nofollow",children:"#209"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Expect single-column sorting."}),` Holding Shift while sorting adds a second sort column, but
only the first is announced and both headers report a sort state
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/208",rel:"nofollow",children:"#208"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Include the group in stacked labels."}),` With grouped columns, a card shows only the leaf
header, so set `,e.jsx(s.code,{children:"meta.stackedLabel"}),' to include the group, such as "Q1 revenue".']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show empty values in words for screen readers."}),` Use visually hidden text, as in the Empty
Values example, not `,e.jsx(s.code,{children:"aria-label"})," on a ",e.jsx(s.code,{children:"<span>"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Check a sticky header against your layout."}),` A fixed navbar or another sticky element on your
page can cover focused content.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Name links and buttons in cells for their row."}),` Write "Edit Ada Lovelace", or add visually
hidden text, rather than a column of identical "Edit" links.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/table/accessibility-tests/",rel:"nofollow",children:"USWDS table accessibility tests"}),`
on your own tables, including a screen reader pass, especially for stacked tables.`]}),`
`]})})]}),e.jsx(y,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+%28in%3Atitle+Table+OR+in%3Atitle+DataTable%29",rel:"nofollow",children:"all open accessibility issues for Table and DataTable"}),"."]})})]}),`
`,e.jsxs(r,{id:"api-reference",intro:e.jsxs(e.Fragment,{children:["DataTable's props, as declared in Vero's types. Props inherited from standard HTML attributes aren't listed; they go on the ",e.jsx(s.code,{children:"<table>"}),". Pass the rows as"," ",e.jsx(s.code,{children:"data"}),", an array with one item per row. For rows in groups, pass these instead of ",e.jsx(s.code,{children:"data"}),", as in the Row Groups example: ",e.jsx(s.code,{children:"groups"})," (your groups, in order), ",e.jsx(s.code,{children:"getGroupRows"})," (returns a group's rows), ",e.jsx(s.code,{children:"renderGroupHeading"})," ","(returns a group heading's content) and an optional ",e.jsx(s.code,{children:"getGroupId"})," (returns a stable key). Storybook can't list those five props, so they're described here. Each column's ",e.jsx(s.code,{children:"meta"})," options are described under ",e.jsx(s.code,{children:"columns"}),"."]}),title:"API reference",children:[e.jsxs(s.p,{children:["Vero types those ",e.jsx(s.code,{children:"meta"})," options on ",e.jsx(s.code,{children:"DataTableColumnDef"}),` rather than adding them to TanStack's
own `,e.jsx(s.code,{children:"ColumnMeta"}),`, which would change the types of every app that imports Vero and clash with any
`,e.jsx(s.code,{children:"meta"})," fields an app already defines. To check them on ",e.jsx(s.code,{children:"ColumnMeta"}),` everywhere, for example with
`,e.jsx(s.code,{children:"createColumnHelper"}),", opt in from your app:"]}),e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-ts",children:`import type { DataTableColumnMeta } from '@capitaltg/vero';
import type { RowData } from '@tanstack/react-table';

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> extends DataTableColumnMeta {}
}
`})}),e.jsx(w,{components:[f]})]})]})}function K(n={}){const{wrapper:s}={...d(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(l,{...n})}):l(n)}export{K as default};

import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as d}from"./index-DL7Mpk60.js";import{M as c,D as h,C as x,a as p}from"./index-BkeyhmAI.js";import{D as j,a,b as u,c as t,d as b,e as g,f as m,g as r,h as w,i as y}from"./DocsLayout-DKqw9UMq.js";import{T as f,a as v,b as T,c as k,d as D}from"./Table-It4vtU0w.js";import{T as i,P as o}from"./Table.stories-u7QQml5Y.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Dc6QYzj1.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./experimental-VNRjj4Pl.js";import"./index-wr67L2tu.js";import"./styles-DnVuGKPq.js";import"./index-CBgW3S2s.js";function l(n){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...d(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:i}),`
`,e.jsx(s.h1,{id:"table",children:"Table"}),`
`,e.jsx(h,{of:i}),`
`,e.jsx(j,{}),`
`,e.jsxs(a,{id:"try-it",intro:"Change the values below to see how the table responds.",title:"Try it",children:[e.jsx(x,{of:o}),e.jsx(p,{of:o})]}),`
`,e.jsxs(a,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a table, when to use DataTable instead, and how to make a table easy to read. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/table/",children:"USWDS table guidance"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(u,{children:[e.jsx(t,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"For data people compare across rows and columns"}),`, such as statistics, budgets or case
counts.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"For directories"}),`: lists of people, offices or resources where every item has the same
fields.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When the content is static or bespoke"}),`, and writing it as markup is clearer than describing
it as data.`]}),`
`]})}),e.jsx(t,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Rows from data with a column definition:"}),` use
`,e.jsx(s.a,{href:"?path=/docs/data-display-datatable--docs",children:"DataTable"}),`. It adds sorting, row headers, grouped
headers and row groups for you.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Data that isn't tabular:"})," use a list, or a description list (",e.jsx(s.code,{children:"<dl>"}),`) for label and value
pairs.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Trends and relationships:"}),` a chart may show them more clearly. A table of the same data is
still a useful alternative to the chart.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Page layout:"})," don't use a table to lay out a page or a dashboard. Use CSS grid or flexbox."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Long text:"}),` keep cells short. Content that runs to paragraphs belongs under headings or in
an `,e.jsx(s.a,{href:"?path=/docs/data-display-accordion--docs",children:"Accordion"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Items with different fields:"})," use a list or cards."]}),`
`]})})]}),e.jsx(b,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep it plain."})," The default style is enough. Extra decoration makes data harder to scan."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Always have a header row"}),`, with short labels that say what each column holds. When one
column identifies each row, such as a name, make that cell a `,e.jsx(s.code,{children:"TableHead"}),` so it's the row's
header.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep each column consistent."}),` Use one unit and one format per column, so values compare
easily. Put the unit in the header, such as "Salary (USD)", rather than in every cell.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Right-align numbers"})," with ",e.jsx(s.code,{children:"text-right"}),` so the digits line up. For amounts, percentages and
counts, add `,e.jsx(s.code,{children:"tabular-nums"}),` so every digit has the same width. Phone numbers, ZIP codes and
dates don't need either.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say where the data comes from."}),` Put the source and the last-updated date near the table,
especially for data that changes often.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Plan for small screens."}),` Any table with more than two columns needs a narrow-screen plan.
The default horizontal scroll suits numeric tables with many columns; `,e.jsx(s.code,{children:'responsive="stack"'}),`
suits directories and record-style data, as in the Stacked example.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use as few columns as you can."}),` People scan down a column more easily than across a row.
Drop columns people don't need, or swap rows and columns.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Match the lines to the setting"})," with ",e.jsx(s.code,{children:"borders"}),". Use ",e.jsx(s.code,{children:"inner"}),` for a table inside a card or
panel that draws its own edge, and `,e.jsx(s.code,{children:"all"})," where an app must match USWDS's default table."]}),`
`]})]}),`
`,e.jsx(a,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(g,{})}),`
`,e.jsxs(a,{id:"accessibility",intro:"What the table handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(m,{children:[e.jsx(r,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"It's a native HTML table"}),`, so assistive technology gets table, row, header and cell roles,
and screen readers' table navigation works.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Headers get a scope from where they sit."})," A ",e.jsx(s.code,{children:"TableHead"}),` in the header row gets
`,e.jsx(s.code,{children:'scope="col"'})," (",e.jsx(s.code,{children:"colgroup"})," when it has a ",e.jsx(s.code,{children:"colSpan"}),`), and one in a body or footer row gets
`,e.jsx(s.code,{children:'scope="row"'}),". Pass ",e.jsx(s.code,{children:"scope"})," to override it. ",e.jsx(s.code,{children:"TableRowGroupHeader"})," is a ",e.jsx(s.code,{children:'<th scope="rowgroup">'}),`
that heads every row in its `,e.jsx(s.code,{children:"TableBody"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The caption names the table."})," ",e.jsx(s.code,{children:"caption"})," renders a ",e.jsx(s.code,{children:"<caption>"}),`, which is the table's
accessible name, visually hidden unless `,e.jsx(s.code,{children:"showCaption"})," is set. An ",e.jsx(s.code,{children:"aria-label"}),` or
`,e.jsx(s.code,{children:"aria-labelledby"})," goes on the ",e.jsx(s.code,{children:"<table>"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Unnamed tables are flagged."}),` In development, the table warns in the console when it renders
with no accessible name: no caption with text, no `,e.jsx(s.code,{children:"aria-label"}),", and no ",e.jsx(s.code,{children:"aria-labelledby"}),`
pointing at text.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A scrolling table is reachable by keyboard."}),` When the table overflows its container, the
wrapper becomes a focusable `,e.jsx(s.code,{children:'role="region"'}),", named by your ",e.jsx(s.code,{children:"aria-label"}),` or a plain-text
`,e.jsx(s.code,{children:"caption"}),", and the arrow keys scroll it. A table that fits adds no tab stop."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus is visible"}),` on the scroll region: a 3px ring outside a 3px white gap, 3.2:1 against the
gap. In forced colors (Windows High Contrast) the ring becomes a system-colored outline.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Stacked tables keep their cell structure."}),` In Chromium, a stacked table is still a table
with rows and cells, but the header row is hidden, so cells have no column headers. Each cell's
`,e.jsx(s.code,{children:"label"}),` is part of its text instead, so a cell reads "Role Engineer". With
`,e.jsx(s.code,{children:'stackedStyle="headers"'}),`, the first cell of each card is read without a label. We checked this
in Chromium only; other browsers may expose stacked tables differently.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"}),` text is 15.2:1 on the striped-row background and 16.5:1 on the page background.
The table's lines are a light gray (about 1.3:1). They're decorative: the header cells, their
`,e.jsx(s.code,{children:"scope"})," and the column alignment carry the structure, so the lines don't need 3:1."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Forced colors:"}),` text, table lines and focus stay visible. Striping is dropped, as expected in
that mode.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Tested with ",e.jsx(s.code,{children:"vitest-axe"})]}),`: basic, grouped-column, row-group and stacked tables, and each
`,e.jsx(s.code,{children:"borders"}),", ",e.jsx(s.code,{children:"striped"})," and ",e.jsx(s.code,{children:"density"})," example."]}),`
`]})}),e.jsx(r,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Give every table a name."})," When a visible heading titles the table, point ",e.jsx(s.code,{children:"aria-labelledby"}),`
at it. Otherwise pass a `,e.jsx(s.code,{children:"caption"}),", with ",e.jsx(s.code,{children:"showCaption"}),` if nothing else on the page titles the
table. If the caption isn't plain text (JSX), also pass `,e.jsx(s.code,{children:"aria-label"}),`: otherwise a table that
scrolls gets a focusable wrapper with no name. The types can't check this for the parts, so
watch for the console warning in development.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mark one row header per row"}),` when a column identifies the row: make that cell a
`,e.jsx(s.code,{children:"TableHead"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Spell out headers in complex tables."}),` For grouped columns or row groups, give each header an
`,e.jsx(s.code,{children:"id"})," and each cell a ",e.jsx(s.code,{children:"headers"}),` listing the headers that apply to it, because screen readers
support `,e.jsx(s.code,{children:"colgroup"})," and ",e.jsx(s.code,{children:"rowgroup"})," scopes unevenly. ",e.jsx(s.code,{children:"DataTable"}),` does this for you. Use
`,e.jsx(s.code,{children:"TableRowGroupHeader"})," for group headings rather than a styled cell."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Label every cell when the table stacks"}),", with ",e.jsx(s.code,{children:"label"}),` on each body cell. In a table with
grouped columns, include the group, such as "Q1 revenue".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Check a sticky header against your layout."}),` In our check, focused links in the rows
scrolled clear of the pinned header, but a fixed navbar or another sticky element on your page
can still cover focused content.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Name links and buttons in cells for their row."}),` Write "Edit Ada Lovelace", or add visually
hidden text, rather than a column of identical "Edit" links.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/table/accessibility-tests/",rel:"nofollow",children:"USWDS table accessibility tests"}),`
on your own tables, including a screen reader pass, especially for stacked tables.`]}),`
`]})})]}),e.jsx(w,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+%28in%3Atitle+Table+OR+in%3Atitle+DataTable%29",rel:"nofollow",children:"all open accessibility issues for Table and DataTable"}),"."]})})]}),`
`,e.jsx(a,{id:"api-reference",intro:e.jsxs(e.Fragment,{children:["Each part's props, as declared in Vero's types. Props inherited from standard HTML attributes aren't listed; each part passes them to its element, so ",e.jsx(s.code,{children:"Table"}),"'s go on the"," ",e.jsx(s.code,{children:"<table>"}),". ",e.jsx(s.code,{children:"TableHeader"}),", ",e.jsx(s.code,{children:"TableBody"}),","," ",e.jsx(s.code,{children:"TableFooter"})," and ",e.jsx(s.code,{children:"TableRow"})," take only standard HTML attributes, so they have no entry."]}),title:"API reference",children:e.jsx(y,{components:[f,v,T,k,D]})})]})}function J(n={}){const{wrapper:s}={...d(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(l,{...n})}):l(n)}export{J as default};

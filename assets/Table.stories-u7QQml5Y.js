import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{T as n,e as f,f as s,b as a,g as t,c as r,d as C}from"./Table-It4vtU0w.js";const qe=[{fruit:"Apples",qty:12,price:"$0.50"},{fruit:"Bananas",qty:8,price:"$0.25"},{fruit:"Cherries",qty:30,price:"$0.10"},{fruit:"Dates",qty:24,price:"$0.40"}],o=y=>e.jsxs(n,{caption:"Fruit inventory",responsive:"none",...y,children:[e.jsx(f,{children:e.jsxs(s,{children:[e.jsx(a,{children:"Fruit"}),e.jsx(a,{className:"text-right",children:"Qty"}),e.jsx(a,{className:"text-right",children:"Price"})]})}),e.jsx(t,{children:qe.map(j=>e.jsxs(s,{children:[e.jsx(a,{children:j.fruit}),e.jsx(r,{className:"text-right tabular-nums",children:j.qty}),e.jsx(r,{className:"text-right tabular-nums",children:j.price})]},j.fruit))})]});o.__docgenInfo={description:`A small fruit table the style examples share, so each one's source shows only the prop it
sets. The Default example shows the full markup.`,methods:[],displayName:"FruitTable",props:{borders:{required:!1,tsType:{name:"union",raw:"TableBorders | null",elements:[{name:"union",raw:"'all' | 'inner' | 'rows' | 'columns' | 'none'",elements:[{name:"literal",value:"'all'"},{name:"literal",value:"'inner'"},{name:"literal",value:"'rows'"},{name:"literal",value:"'columns'"},{name:"literal",value:"'none'"}]},{name:"null"}]},description:"Which lines the table draws. See {@link TableBorders}. Defaults to `rows`."},striped:{required:!1,tsType:{name:"union",raw:"boolean | null",elements:[{name:"boolean"},{name:"null"}]},description:"Shades every other body row. Defaults to `false`."},density:{required:!1,tsType:{name:"union",raw:"'compact' | 'default' | 'comfortable' | null",elements:[{name:"literal",value:"'compact'"},{name:"literal",value:"'default'"},{name:"literal",value:"'comfortable'"},{name:"null"}]},description:"The cell padding and text size: `compact` (14px text, rows about 28px), `default` (16px\ntext, about 40px) or `comfortable` (16px text, about 56px). Defaults to `default`."},stickyHeader:{required:!1,tsType:{name:"union",raw:"boolean | null",elements:[{name:"boolean"},{name:"null"}]},description:'Pins the header row to the top of the scrolling area while the rows scroll past it. It needs\na scrolling ancestor: the page, or a container with a fixed height. Pair it with\n`responsive="none"`, so the scroll wrapper doesn\'t become the sticky container. The pinned\nheader uses the page background. Defaults to `false`.'},responsive:{required:!1,tsType:{name:"union",raw:"'scroll' | 'stack' | 'none'",elements:[{name:"literal",value:"'scroll'"},{name:"literal",value:"'stack'"},{name:"literal",value:"'none'"}]},description:"How the table adapts to narrow viewports.\n- `scroll` (default): wrap the table in a horizontal scroll region. It\n  becomes focusable and named only when the table overflows.\n- `stack`: below `stackBreakpoint`, each row becomes a card with every\n  value labelled. The header row is hidden, so sorting isn't available.\n- `none`: no responsive treatment.\n@default 'scroll'"},stackBreakpoint:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"The width below which a `stack` table becomes cards: `sm` (640px), `md`\n(768px) or `lg` (1024px).\n@default 'md'"},stackedStyle:{required:!1,tsType:{name:"union",raw:"'default' | 'headers'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'headers'"}]},description:"How each card is presented when the table is stacked. `headers` promotes\nthe first cell of every row to the card's heading (USWDS\n`usa-table--stacked-header`). Ignored unless `responsive=\"stack\"`.\n@default 'default'"},caption:{required:!1,tsType:{name:"ReactNode"},description:"The table's `<caption>` and accessible name. A convenience for the common\ncase; compose `TableCaption` yourself when the caption needs its own\nmarkup or has to sit somewhere specific."},showCaption:{required:!1,tsType:{name:"boolean"},description:"Shows `caption` on screen. By default the caption is visually hidden but\nstill names the table for screen readers.\n@default false"},"aria-label":{required:!1,tsType:{name:"string"},description:"The table's accessible name when there's no visible title. Also names the\nscroll region, so pass it alongside a JSX `caption`."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:`The id of a visible heading that titles the table. The best way to name a
table that has one.`}},composes:["Omit"]};const Be=()=>e.jsx(o,{borders:"all"});Be.__docgenInfo={description:"A line around every cell.",methods:[],displayName:"TableAllBorders"};const Pe=`import { FruitTable } from './FruitTable';

/** A line around every cell. */
export const TableAllBorders = () => <FruitTable borders="all" />;
`,Qe=()=>e.jsx(o,{borders:"columns"});Qe.__docgenInfo={description:"Lines between columns only.",methods:[],displayName:"TableColumnBorders"};const Ue=`import { FruitTable } from './FruitTable';

/** Lines between columns only. */
export const TableColumnBorders = () => <FruitTable borders="columns" />;
`,$e=()=>e.jsx(o,{density:"comfortable"});$e.__docgenInfo={description:"More padding, for taller rows.",methods:[],displayName:"TableComfortable"};const Le=`import { FruitTable } from './FruitTable';

/** More padding, for taller rows. */
export const TableComfortable = () => <FruitTable density="comfortable" />;
`,Ge=()=>e.jsx(o,{density:"compact"});Ge.__docgenInfo={description:"Tighter padding and 14px text.",methods:[],displayName:"TableCompact"};const We=`import { FruitTable } from './FruitTable';

/** Tighter padding and 14px text. */
export const TableCompact = () => <FruitTable density="compact" />;
`,Fe=()=>e.jsx(o,{borders:"inner"});Fe.__docgenInfo={description:"Lines between rows and columns, with no outer edge.",methods:[],displayName:"TableInnerBorders"};const ze=`import { FruitTable } from './FruitTable';

/** Lines between rows and columns, with no outer edge. */
export const TableInnerBorders = () => <FruitTable borders="inner" />;
`,_e=()=>e.jsx(o,{striped:!0,borders:"none"});_e.__docgenInfo={description:"No lines, with striped rows to keep them easy to follow.",methods:[],displayName:"TableNoBorders"};const Oe=`import { FruitTable } from './FruitTable';

/** No lines, with striped rows to keep them easy to follow. */
export const TableNoBorders = () => <FruitTable striped borders="none" />;
`,Ae=()=>e.jsx(o,{striped:!0});Ae.__docgenInfo={description:"Every other row shaded.",methods:[],displayName:"TableStriped"};const Ve=`import { FruitTable } from './FruitTable';

/** Every other row shaded. */
export const TableStriped = () => <FruitTable striped />;
`,Ie=()=>e.jsxs(n,{caption:"Regional sales by half",children:[e.jsxs(f,{children:[e.jsxs(s,{children:[e.jsx(a,{rowSpan:2,scope:"col",children:"Region"}),e.jsx(a,{className:"text-center",colSpan:2,scope:"colgroup",children:"First half"}),e.jsx(a,{className:"text-center",colSpan:2,scope:"colgroup",children:"Second half"})]}),e.jsxs(s,{children:[e.jsx(a,{className:"text-right",scope:"col",children:"Q1"}),e.jsx(a,{className:"text-right",scope:"col",children:"Q2"}),e.jsx(a,{className:"text-right",scope:"col",children:"Q3"}),e.jsx(a,{className:"text-right",scope:"col",children:"Q4"})]})]}),e.jsxs(t,{children:[e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"North"}),e.jsx(r,{className:"text-right",children:"$120k"}),e.jsx(r,{className:"text-right",children:"$140k"}),e.jsx(r,{className:"text-right",children:"$132k"}),e.jsx(r,{className:"text-right",children:"$158k"})]}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"South"}),e.jsx(r,{className:"text-right",children:"$98k"}),e.jsx(r,{className:"text-right",children:"$112k"}),e.jsx(r,{className:"text-right",children:"$105k"}),e.jsx(r,{className:"text-right",children:"$121k"})]})]})]});Ie.__docgenInfo={description:'Multi-level column headers. Group headers span their child columns with\n`colSpan` and use `scope="colgroup"`; the leaf headers use `scope="col"`.',methods:[],displayName:"TableColumnGroups"};const Ye=`import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../src/Table';

/**
 * Multi-level column headers. Group headers span their child columns with
 * \`colSpan\` and use \`scope="colgroup"\`; the leaf headers use \`scope="col"\`.
 */
export const TableColumnGroups = () => (
  <Table caption="Regional sales by half">
    <TableHeader>
      <TableRow>
        <TableHead rowSpan={2} scope="col">
          Region
        </TableHead>
        <TableHead className="text-center" colSpan={2} scope="colgroup">
          First half
        </TableHead>
        <TableHead className="text-center" colSpan={2} scope="colgroup">
          Second half
        </TableHead>
      </TableRow>
      <TableRow>
        <TableHead className="text-right" scope="col">
          Q1
        </TableHead>
        <TableHead className="text-right" scope="col">
          Q2
        </TableHead>
        <TableHead className="text-right" scope="col">
          Q3
        </TableHead>
        <TableHead className="text-right" scope="col">
          Q4
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableHead scope="row">North</TableHead>
        <TableCell className="text-right">$120k</TableCell>
        <TableCell className="text-right">$140k</TableCell>
        <TableCell className="text-right">$132k</TableCell>
        <TableCell className="text-right">$158k</TableCell>
      </TableRow>
      <TableRow>
        <TableHead scope="row">South</TableHead>
        <TableCell className="text-right">$98k</TableCell>
        <TableCell className="text-right">$112k</TableCell>
        <TableCell className="text-right">$105k</TableCell>
        <TableCell className="text-right">$121k</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);
`,De=()=>e.jsxs(n,{caption:"Quarterly revenue",children:[e.jsx(f,{children:e.jsxs(s,{children:[e.jsx(a,{scope:"col",children:"Quarter"}),e.jsx(a,{className:"text-right",scope:"col",children:"Revenue"}),e.jsx(a,{className:"text-right",scope:"col",children:"Change"})]})}),e.jsxs(t,{children:[e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Q1"}),e.jsx(r,{className:"text-right",children:"$1.2M"}),e.jsx(r,{className:"text-right",children:"+4%"})]}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Q2"}),e.jsx(r,{className:"text-right",children:"$1.4M"}),e.jsx(r,{className:"text-right",children:"+17%"})]}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Q3"}),e.jsx(r,{className:"text-right",children:"$1.3M"}),e.jsx(r,{className:"text-right",children:"−7%"})]})]})]});De.__docgenInfo={description:'A small, static table composed from the primitives — no `data`/`columns`\nconfig needed. Note `scope="col"` on the column headers and `scope="row"` on\nthe first cell of each body row.',methods:[],displayName:"TableBasic"};const Je=`import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../src/Table';

/**
 * A small, static table composed from the primitives — no \`data\`/\`columns\`
 * config needed. Note \`scope="col"\` on the column headers and \`scope="row"\` on
 * the first cell of each body row.
 */
export const TableBasic = () => (
  <Table caption="Quarterly revenue">
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Quarter</TableHead>
        <TableHead className="text-right" scope="col">
          Revenue
        </TableHead>
        <TableHead className="text-right" scope="col">
          Change
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableHead scope="row">Q1</TableHead>
        <TableCell className="text-right">$1.2M</TableCell>
        <TableCell className="text-right">+4%</TableCell>
      </TableRow>
      <TableRow>
        <TableHead scope="row">Q2</TableHead>
        <TableCell className="text-right">$1.4M</TableCell>
        <TableCell className="text-right">+17%</TableCell>
      </TableRow>
      <TableRow>
        <TableHead scope="row">Q3</TableHead>
        <TableCell className="text-right">$1.3M</TableCell>
        <TableCell className="text-right">−7%</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);
`,Me=()=>e.jsxs(n,{caption:"Employees by department",children:[e.jsx(f,{children:e.jsxs(s,{children:[e.jsx(a,{scope:"col",children:"Name"}),e.jsx(a,{scope:"col",children:"Role"}),e.jsx(a,{scope:"col",children:"Location"})]})}),e.jsxs(t,{children:[e.jsx(C,{colSpan:3,children:"Engineering"}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Ada Lovelace"}),e.jsx(r,{children:"Engineer"}),e.jsx(r,{children:"London"})]}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Grace Hopper"}),e.jsx(r,{children:"Engineer"}),e.jsx(r,{children:"New York"})]})]}),e.jsxs(t,{children:[e.jsx(C,{colSpan:3,children:"Research"}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Alan Turing"}),e.jsx(r,{children:"Researcher"}),e.jsx(r,{children:"Manchester"})]})]})]});Me.__docgenInfo={description:'Row groups with the primitives. Each `<TableBody>` is one group, opened by a\n`TableRowGroupHeader`: a full-width `<th scope="rowgroup">` that heads the\nrows below it. Give it the table\'s column count as `colSpan`.',methods:[],displayName:"TableRowGroups"};const Xe=`import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableRowGroupHeader,
} from '../src/Table';

/**
 * Row groups with the primitives. Each \`<TableBody>\` is one group, opened by a
 * \`TableRowGroupHeader\`: a full-width \`<th scope="rowgroup">\` that heads the
 * rows below it. Give it the table's column count as \`colSpan\`.
 */
export const TableRowGroups = () => (
  <Table caption="Employees by department">
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Name</TableHead>
        <TableHead scope="col">Role</TableHead>
        <TableHead scope="col">Location</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRowGroupHeader colSpan={3}>Engineering</TableRowGroupHeader>
      <TableRow>
        <TableHead scope="row">Ada Lovelace</TableHead>
        <TableCell>Engineer</TableCell>
        <TableCell>London</TableCell>
      </TableRow>
      <TableRow>
        <TableHead scope="row">Grace Hopper</TableHead>
        <TableCell>Engineer</TableCell>
        <TableCell>New York</TableCell>
      </TableRow>
    </TableBody>
    <TableBody>
      <TableRowGroupHeader colSpan={3}>Research</TableRowGroupHeader>
      <TableRow>
        <TableHead scope="row">Alan Turing</TableHead>
        <TableCell>Researcher</TableCell>
        <TableCell>Manchester</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);
`,Ee=()=>e.jsxs(n,{caption:"Quarterly revenue",responsive:"stack",children:[e.jsx(f,{children:e.jsxs(s,{children:[e.jsx(a,{scope:"col",children:"Quarter"}),e.jsx(a,{className:"text-right",scope:"col",children:"Revenue"}),e.jsx(a,{className:"text-right",scope:"col",children:"Change"})]})}),e.jsxs(t,{children:[e.jsxs(s,{children:[e.jsx(a,{label:"Quarter",scope:"row",children:"Q1"}),e.jsx(r,{className:"text-right",label:"Revenue",children:"$1.2M"}),e.jsx(r,{className:"text-right",label:"Change vs. Q4",children:"+4%"})]}),e.jsxs(s,{children:[e.jsx(a,{label:"Quarter",scope:"row",children:"Q2"}),e.jsx(r,{className:"text-right",label:"Revenue",children:"$1.4M"}),e.jsx(r,{className:"text-right",label:"Change vs. Q1",children:"+17%"})]}),e.jsxs(s,{children:[e.jsx(a,{label:"Quarter",scope:"row",children:"Q3"}),e.jsx(r,{className:"text-right",label:"Revenue",children:"$1.3M"}),e.jsx(r,{className:"text-right",label:"Change vs. Q2",children:"−7%"})]})]})]});Ee.__docgenInfo={description:'Stacked (card) mode with the primitives. Below the breakpoint each row\nbecomes a card, and each body cell shows its `label` above its value — pass\nthe column header, or anything more specific (see the "Change" column).\n`DataTable` fills the labels in from its column definitions for you.',methods:[],displayName:"TableStacked"};const Ke=`import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../src/Table';

/**
 * Stacked (card) mode with the primitives. Below the breakpoint each row
 * becomes a card, and each body cell shows its \`label\` above its value — pass
 * the column header, or anything more specific (see the "Change" column).
 * \`DataTable\` fills the labels in from its column definitions for you.
 */
export const TableStacked = () => (
  <Table caption="Quarterly revenue" responsive="stack">
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Quarter</TableHead>
        <TableHead className="text-right" scope="col">
          Revenue
        </TableHead>
        <TableHead className="text-right" scope="col">
          Change
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableHead label="Quarter" scope="row">
          Q1
        </TableHead>
        <TableCell className="text-right" label="Revenue">
          $1.2M
        </TableCell>
        <TableCell className="text-right" label="Change vs. Q4">
          +4%
        </TableCell>
      </TableRow>
      <TableRow>
        <TableHead label="Quarter" scope="row">
          Q2
        </TableHead>
        <TableCell className="text-right" label="Revenue">
          $1.4M
        </TableCell>
        <TableCell className="text-right" label="Change vs. Q1">
          +17%
        </TableCell>
      </TableRow>
      <TableRow>
        <TableHead label="Quarter" scope="row">
          Q3
        </TableHead>
        <TableCell className="text-right" label="Revenue">
          $1.3M
        </TableCell>
        <TableCell className="text-right" label="Change vs. Q2">
          −7%
        </TableCell>
      </TableRow>
    </TableBody>
  </Table>
);
`,Ze={title:"Data & Display/Table",tags:["experimental"],component:n,parameters:{docs:{description:{component:"⚠️ **Experimental** — exported for early feedback. The API may change, or these components may be removed, without a major version bump. Each export is tagged `@experimental`, and the first table to mount logs a one-time warning in development builds. See the [Table plan](https://github.com/capitaltg/vero/blob/main/src/components/Table/PLAN.md) for status.\n\nAn accessible table styled after the [USWDS table](https://designsystem.digital.gov/components/table/), composed from parts that wrap the native elements: `Table`, `TableCaption`, `TableHeader`, `TableBody`, `TableRowGroupHeader`, `TableFooter`, `TableRow`, `TableHead` and `TableCell`. Use it when the content is static or bespoke and reads more clearly as markup. When you have rows of data and a column definition, use [DataTable](?path=/docs/data-display-datatable--docs), which renders through these parts and adds sorting, grouping and headers for you. Don't mix the two in one table."}}},argTypes:{showCaption:{control:"boolean"},borders:{control:"radio",options:["all","inner","rows","columns","none"]},striped:{control:"boolean"},density:{control:"radio",options:["compact","default","comfortable"]},responsive:{control:"radio",options:["scroll","stack","none"]},stackBreakpoint:{control:"radio",options:["sm","md","lg"]},stackedStyle:{control:"radio",options:["default","headers"]},stickyHeader:{control:"boolean"}}},l=y=>({controls:{disable:!0},docs:{source:{code:y,language:"tsx"}}}),c={args:{borders:"rows",striped:!1,density:"default",responsive:"none",showCaption:!0},render:y=>e.jsxs(n,{...y,caption:"Fruit inventory",children:[e.jsx(f,{children:e.jsxs(s,{children:[e.jsx(a,{scope:"col",children:"Fruit"}),e.jsx(a,{className:"text-right",scope:"col",children:"Qty"}),e.jsx(a,{className:"text-right",scope:"col",children:"Price"})]})}),e.jsxs(t,{children:[e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Apples"}),e.jsx(r,{className:"text-right",children:"12"}),e.jsx(r,{className:"text-right",children:"$0.50"})]}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Bananas"}),e.jsx(r,{className:"text-right",children:"8"}),e.jsx(r,{className:"text-right",children:"$0.25"})]}),e.jsxs(s,{children:[e.jsx(a,{scope:"row",children:"Cherries"}),e.jsx(r,{className:"text-right",children:"30"}),e.jsx(r,{className:"text-right",children:"$0.10"})]})]})]})},i={render:()=>e.jsx(De,{}),parameters:l(Je)},d={render:()=>e.jsx(Be,{}),parameters:l(Pe)},p={render:()=>e.jsx(Fe,{}),parameters:l(ze)},b={render:()=>e.jsx(Qe,{}),parameters:l(Ue)},h={render:()=>e.jsx(_e,{}),parameters:l(Oe)},m={render:()=>e.jsx(Ae,{}),parameters:l(Ve)},u={render:()=>e.jsx(Ge,{}),parameters:l(We)},T={render:()=>e.jsx($e,{}),parameters:l(Le)},w={render:()=>e.jsx(Ie,{}),parameters:l(Ye)},x={render:()=>e.jsx(Me,{}),parameters:l(Xe)},g={render:()=>e.jsx(Ee,{}),parameters:{...l(Ke),viewport:{defaultViewport:"mobile2"}}};var N,H,v,R,S;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    borders: 'rows',
    striped: false,
    density: 'default',
    responsive: 'none',
    showCaption: true
  },
  render: args => <Table {...args} caption="Fruit inventory">
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Fruit</TableHead>
          <TableHead className="text-right" scope="col">
            Qty
          </TableHead>
          <TableHead className="text-right" scope="col">
            Price
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Apples</TableHead>
          <TableCell className="text-right">12</TableCell>
          <TableCell className="text-right">$0.50</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Bananas</TableHead>
          <TableCell className="text-right">8</TableCell>
          <TableCell className="text-right">$0.25</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Cherries</TableHead>
          <TableCell className="text-right">30</TableCell>
          <TableCell className="text-right">$0.10</TableCell>
        </TableRow>
      </TableBody>
    </Table>
}`,...(v=(H=c.parameters)==null?void 0:H.docs)==null?void 0:v.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(S=(R=c.parameters)==null?void 0:R.docs)==null?void 0:S.description}}};var k,B,Q,$,G;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <TableBasic />,
  parameters: withSource(sourcePrimitive)
}`,...(Q=(B=i.parameters)==null?void 0:B.docs)==null?void 0:Q.source},description:{story:'Compose the parts as you would the native elements. A `TableHead` in the header row gets\n`scope="col"`, and one in a body row gets `scope="row"`, so make the cell that identifies\neach row a `TableHead`. `caption` names the table; it\'s visually hidden unless you pass\n`showCaption`. Compose a `TableCaption` instead when the caption needs its own markup.',...(G=($=i.parameters)==null?void 0:$.docs)==null?void 0:G.description}}};var F,_,A,I,D;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <TableAllBorders />,
  parameters: withSource(sourceAllBorders)
}`,...(A=(_=d.parameters)==null?void 0:_.docs)==null?void 0:A.source},description:{story:'`borders="all"` draws a line around every cell, as USWDS draws a table by default. Use it\nwhere an app must match USWDS\'s default table.',...(D=(I=d.parameters)==null?void 0:I.docs)==null?void 0:D.description}}};var M,E,q,P,U;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <TableInnerBorders />,
  parameters: withSource(sourceInnerBorders)
}`,...(q=(E=p.parameters)==null?void 0:E.docs)==null?void 0:q.source},description:{story:`\`borders="inner"\` draws lines between rows and columns, but no outer edge. Use it for a
table inside a card, panel or dialog that draws its own edge, so the table doesn't add a
second one.`,...(U=(P=p.parameters)==null?void 0:P.docs)==null?void 0:U.description}}};var L,W,z,O,V;b.parameters={...b.parameters,docs:{...(L=b.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <TableColumnBorders />,
  parameters: withSource(sourceColumnBorders)
}`,...(z=(W=b.parameters)==null?void 0:W.docs)==null?void 0:z.source},description:{story:'`borders="columns"` draws lines between columns only.',...(V=(O=b.parameters)==null?void 0:O.docs)==null?void 0:V.description}}};var Y,J,X,K,Z;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: () => <TableNoBorders />,
  parameters: withSource(sourceNoBorders)
}`,...(X=(J=h.parameters)==null?void 0:J.docs)==null?void 0:X.source},description:{story:'`borders="none"` draws no lines. Pair it with `striped`, as here, to keep long rows easy\nto follow.',...(Z=(K=h.parameters)==null?void 0:K.docs)==null?void 0:Z.description}}};var ee,ae,re,se,le;m.parameters={...m.parameters,docs:{...(ee=m.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <TableStriped />,
  parameters: withSource(sourceStriped)
}`,...(re=(ae=m.parameters)==null?void 0:ae.docs)==null?void 0:re.source},description:{story:"`striped` shades every other row, which helps people follow wide rows. It works with any\n`borders`. In a table with row groups, each group starts unstriped.",...(le=(se=m.parameters)==null?void 0:se.docs)==null?void 0:le.description}}};var oe,te,ne,ce,ie;u.parameters={...u.parameters,docs:{...(oe=u.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <TableCompact />,
  parameters: withSource(sourceCompact)
}`,...(ne=(te=u.parameters)==null?void 0:te.docs)==null?void 0:ne.source},description:{story:'`density="compact"` uses tighter padding and 14px text, for rows about 28px tall. Use it\nfor dense data people scan, and avoid it in stacked tables.',...(ie=(ce=u.parameters)==null?void 0:ce.docs)==null?void 0:ie.description}}};var de,pe,be,he,me;T.parameters={...T.parameters,docs:{...(de=T.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <TableComfortable />,
  parameters: withSource(sourceComfortable)
}`,...(be=(pe=T.parameters)==null?void 0:pe.docs)==null?void 0:be.source},description:{story:'`density="comfortable"` adds padding for rows about 56px tall, compared with about 40px by\ndefault. Use it for tables people tap on, or that show a few rows of key data.',...(me=(he=T.parameters)==null?void 0:he.docs)==null?void 0:me.description}}};var ue,Te,we,xe,ge;w.parameters={...w.parameters,docs:{...(ue=w.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: () => <TableColumnGroups />,
  parameters: withSource(sourceColumnGroups)
}`,...(we=(Te=w.parameters)==null?void 0:Te.docs)==null?void 0:we.source},description:{story:'Give a header a `colSpan` to group the columns under it; a `TableHead` with a `colSpan`\ngets `scope="colgroup"`. Unlike `DataTable`, the parts don\'t add `id` and `headers`, so for\ncomplex tables give each header an `id` and each cell a `headers` list yourself, or use\n`DataTable`.',...(ge=(xe=w.parameters)==null?void 0:xe.docs)==null?void 0:ge.description}}};var fe,ye,je,Ce,Ne;x.parameters={...x.parameters,docs:{...(fe=x.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => <TableRowGroups />,
  parameters: withSource(sourceRowGroups)
}`,...(je=(ye=x.parameters)==null?void 0:ye.docs)==null?void 0:je.source},description:{story:"Use one `TableBody` per group, and open each with a `TableRowGroupHeader`: a full-width\n`<th scope=\"rowgroup\">` that heads the group's rows for assistive technology. Give it the\ntable's column count as `colSpan`. Its content can be anything.",...(Ne=(Ce=x.parameters)==null?void 0:Ce.docs)==null?void 0:Ne.description}}};var He,ve,Re,Se,ke;g.parameters={...g.parameters,docs:{...(He=g.parameters)==null?void 0:He.docs,source:{originalSource:`{
  render: () => <TableStacked />,
  parameters: {
    ...withSource(sourceStacked),
    viewport: {
      defaultViewport: 'mobile2'
    }
  }
}`,...(Re=(ve=g.parameters)==null?void 0:ve.docs)==null?void 0:Re.source},description:{story:'`responsive="stack"` turns each row into a card below `stackBreakpoint`: `sm` (640px),\n`md` (768px, the default) or `lg` (1024px). Give each body cell a `label`, usually its\ncolumn header, to show above its value; it renders only while stacked, and can hold any\ncontent. Add `stackedStyle="headers"` to make each row\'s first cell the card\'s heading. The\nheader row is hidden while stacked. Resize the preview narrower than 768px to see it\nreflow.',...(ke=(Se=g.parameters)==null?void 0:Se.docs)==null?void 0:ke.description}}};const ea=["Playground","Default","AllBorders","InnerBorders","ColumnBorders","NoBorders","Striped","Compact","Comfortable","ColumnGroups","RowGroupSections","Stacked"],sa=Object.freeze(Object.defineProperty({__proto__:null,AllBorders:d,ColumnBorders:b,ColumnGroups:w,Comfortable:T,Compact:u,Default:i,InnerBorders:p,NoBorders:h,Playground:c,RowGroupSections:x,Stacked:g,Striped:m,__namedExportsOrder:ea,default:Ze},Symbol.toStringTag,{value:"Module"}));export{c as P,sa as T};

import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as r}from"./index-DL7Mpk60.js";import{M as i}from"./index-CvnCaxNV.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-iUUNQPvq.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function o(d){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...d.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Utilities/Z-Index/configureZIndex"}),`
`,e.jsx(n.h1,{id:"configurezindex",children:"configureZIndex"}),`
`,e.jsx(n.p,{children:"Sets global z-index defaults for any or all overlay types. Call this once during app initialization, before any components render."}),`
`,e.jsxs(n.p,{children:["All overlay components in Vero (",e.jsx(n.code,{children:"Select"}),", ",e.jsx(n.code,{children:"Combobox"}),", ",e.jsx(n.code,{children:"Popover"}),", ",e.jsx(n.code,{children:"Tooltip"}),", ",e.jsx(n.code,{children:"Dialog"}),", ",e.jsx(n.code,{children:"DropdownButton"}),") and the sticky ",e.jsx(n.code,{children:"Navbar"})," use a shared z-index system configured through these functions."]}),`
`,e.jsx(n.h2,{id:"parameters",children:"Parameters"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Name"}),e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Description"})]})}),e.jsx(n.tbody,{children:e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"config"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"Partial<ZIndexConfig>"})}),e.jsxs(n.td,{children:["An object with any subset of the z-index keys (",e.jsx(n.code,{children:"popover"}),", ",e.jsx(n.code,{children:"tooltip"}),", ",e.jsx(n.code,{children:"overlay"}),", ",e.jsx(n.code,{children:"dialog"}),", ",e.jsx(n.code,{children:"dropdown"}),", ",e.jsx(n.code,{children:"navbar"}),") mapped to number values."]})]})})]}),`
`,e.jsx(n.h2,{id:"default-values",children:"Default values"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Key"}),e.jsx(n.th,{children:"Default"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"popover"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"50"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"tooltip"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"50"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"overlay"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"50"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"dialog"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"50"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"dropdown"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"50"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"navbar"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"40"})})]})]})]}),`
`,e.jsx(n.h2,{id:"how-the-layers-stack",children:"How the layers stack"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Menus and popovers render at the end of ",e.jsx(n.code,{children:"<body>"}),"."]})," ",e.jsx(n.code,{children:"Select"}),", ",e.jsx(n.code,{children:"Combobox"}),", ",e.jsx(n.code,{children:"MultiSelect"}),`,
`,e.jsx(n.code,{children:"Autocomplete"}),", ",e.jsx(n.code,{children:"DropdownButton"}),", ",e.jsx(n.code,{children:"Popover"}),` and the date pickers don't render inside the
component they open from, so their z-index is compared with the rest of the page. One opened
from inside a `,e.jsx(n.code,{children:"Dialog"})," is compared with the dialog's own z-index."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Keep ",e.jsx(n.code,{children:"dropdown"})," and ",e.jsx(n.code,{children:"popover"})," at or above ",e.jsx(n.code,{children:"dialog"}),"."]})," With the defaults they all share ",e.jsx(n.code,{children:"50"}),`,
and a list opened from a dialog wins because it comes later in the page. Set `,e.jsx(n.code,{children:"dialog"}),` higher and
those lists open behind the dialog.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Tooltips render next to their trigger."}),` Inside a dialog a tooltip is already above it. The
`,e.jsx(n.code,{children:"tooltip"})," value matters when a tooltip has to clear other layers on the page."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["A sticky ",e.jsx(n.code,{children:"navbar"})," sits below the overlays"]}),", so they open over it, and above the ",e.jsx(n.code,{children:"10"})," and ",e.jsx(n.code,{children:"20"}),`
that page content commonly uses. A sticky navbar forms its own stacking layer, so anything that
renders inside it, such as a tooltip on a navbar action, ranks against the rest of the page at
the `,e.jsx(n.code,{children:"navbar"})," value."]}),`
`]}),`
`,e.jsx(n.h2,{id:"example",children:"Example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`import { configureZIndex } from '@capitaltg/vero';

// Every layer that can open inside a dialog sits above it.
configureZIndex({
  navbar: 900,
  overlay: 1000,
  dialog: 1000,
  dropdown: 1100,
  popover: 1100,
  tooltip: 1200,
});
`})})]})}function g(d={}){const{wrapper:n}={...r(),...d.components};return n?e.jsx(n,{...d,children:e.jsx(o,{...d})}):o(d)}export{g as default};

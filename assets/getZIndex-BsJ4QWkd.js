import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as r}from"./index-DL7Mpk60.js";import{M as o}from"./index-D6tHNSTu.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Bh-5uoZ4.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function d(t){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...r(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Utilities/Z-Index/getZIndex"}),`
`,e.jsx(n.h1,{id:"getzindex",children:"getZIndex"}),`
`,e.jsx(n.p,{children:"Returns the z-index value for a given overlay type, applying an optional per-instance override. Used internally by overlay components — available if you need the same value in custom components."}),`
`,e.jsx(n.h2,{id:"parameters",children:"Parameters"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Name"}),e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Description"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"type"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"keyof ZIndexConfig"})}),e.jsxs(n.td,{children:["The overlay type: ",e.jsx(n.code,{children:"'popover'"}),", ",e.jsx(n.code,{children:"'tooltip'"}),", ",e.jsx(n.code,{children:"'overlay'"}),", ",e.jsx(n.code,{children:"'dialog'"}),", ",e.jsx(n.code,{children:"'dropdown'"}),", or ",e.jsx(n.code,{children:"'navbar'"}),"."]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"override"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"number"})}),e.jsx(n.td,{children:"Optional. When provided, this value is returned directly instead of the configured default."})]})]})]}),`
`,e.jsx(n.h2,{id:"example",children:"Example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`import { getZIndex } from '@capitaltg/vero';

// Returns the configured default for 'dropdown'
const z = getZIndex('dropdown');

// Returns 999 regardless of the configured default
const z = getZIndex('dropdown', 999);
`})}),`
`,e.jsxs(n.p,{children:["Per-component ",e.jsx(n.code,{children:"zIndex"})," props on overlay components (e.g. ",e.jsx(n.code,{children:"<Select zIndex={999} />"}),") call this internally, so you only need ",e.jsx(n.code,{children:"getZIndex"})," directly when building custom overlays."]})]})}function u(t={}){const{wrapper:n}={...r(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(d,{...t})}):d(t)}export{u as default};

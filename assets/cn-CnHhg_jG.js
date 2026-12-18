import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as i}from"./index-DL7Mpk60.js";import{M as r}from"./index-CvnCaxNV.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-iUUNQPvq.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function s(t){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...i(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Utilities/Functions/cn"}),`
`,e.jsx(n.h1,{id:"cn",children:"cn"}),`
`,e.jsxs(n.p,{children:["Merges Tailwind CSS class names, resolving conflicts via ",e.jsx(n.code,{children:"tailwind-merge"})," and handling conditionals via ",e.jsx(n.code,{children:"clsx"}),". Use this anywhere you need to combine or conditionally apply Tailwind classes."]}),`
`,e.jsx(n.h2,{id:"parameters",children:"Parameters"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Name"}),e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Description"})]})}),e.jsx(n.tbody,{children:e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"...inputs"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"ClassValue[]"})}),e.jsxs(n.td,{children:["Any combination of strings, arrays, or objects accepted by ",e.jsx(n.code,{children:"clsx"}),". Falsy values are ignored."]})]})})]}),`
`,e.jsx(n.h2,{id:"example",children:"Example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { cn } from '@capitaltg/vero';

// Merge static and conditional classes
cn('px-4 py-2', isActive && 'bg-primary text-white', className)

// Resolve conflicts — last value wins
cn('text-red-500', 'text-blue-500') // → 'text-blue-500'
`})})]})}function u(t={}){const{wrapper:n}={...i(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{u as default};

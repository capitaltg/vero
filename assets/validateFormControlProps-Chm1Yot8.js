import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as o}from"./index-DL7Mpk60.js";import{M as i}from"./index-CvnCaxNV.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-iUUNQPvq.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function n(t){const r={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Utilities/Functions/validateFormControlProps"}),`
`,e.jsx(r.h1,{id:"validateformcontrolprops",children:"validateFormControlProps"}),`
`,e.jsxs(r.p,{children:["Validates that a form control has either a ",e.jsx(r.code,{children:"label"})," prop or an ",e.jsx(r.code,{children:"aria-label"})," attribute — but not both. Throws a descriptive error at runtime if the constraint is violated. Use this in custom form controls to enforce the same accessible labeling pattern used across the library."]}),`
`,e.jsx(r.h2,{id:"parameters",children:"Parameters"}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Name"}),e.jsx(r.th,{children:"Type"}),e.jsx(r.th,{children:"Description"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"componentName"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"string"})}),e.jsx(r.td,{children:"Used in the thrown error message to identify the component."})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"label"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"ReactNode"})}),e.jsx(r.td,{children:"The label prop value from the component."})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"ariaLabel"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"string"})}),e.jsxs(r.td,{children:["The ",e.jsx(r.code,{children:"aria-label"})," prop value from the component."]})]})]})]}),`
`,e.jsx(r.h2,{id:"throws",children:"Throws"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:["If neither ",e.jsx(r.code,{children:"label"})," nor ",e.jsx(r.code,{children:"aria-label"})," is provided"]}),`
`,e.jsxs(r.li,{children:["If both ",e.jsx(r.code,{children:"label"})," and ",e.jsx(r.code,{children:"aria-label"})," are provided"]}),`
`]}),`
`,e.jsx(r.h2,{id:"example",children:"Example"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-tsx",children:`import { validateFormControlProps } from '@capitaltg/vero';

const MyInput = React.forwardRef(({ label, 'aria-label': ariaLabel, ...props }, ref) => {
  validateFormControlProps('MyInput', label, ariaLabel);
  // ...
});
`})})]})}function b(t={}){const{wrapper:r}={...o(),...t.components};return r?e.jsx(r,{...t,children:e.jsx(n,{...t})}):n(t)}export{b as default};

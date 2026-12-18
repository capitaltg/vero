import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as i}from"./index-DL7Mpk60.js";import{M as t}from"./index-D6tHNSTu.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Bh-5uoZ4.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function d(n){const r={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Utilities/Hooks/useAriaLabelled"}),`
`,e.jsx(r.h1,{id:"usearialabelled",children:"useAriaLabelled"}),`
`,e.jsxs(r.p,{children:["Generates ",e.jsx(r.code,{children:"aria-labelledby"})," and ",e.jsx(r.code,{children:"aria-describedby"})," attributes for form controls that have labels positioned outside the control element (e.g. checkboxes, radios)."]}),`
`,e.jsx(r.h2,{id:"parameters",children:"Parameters"}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Name"}),e.jsx(r.th,{children:"Type"}),e.jsx(r.th,{children:"Description"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"label"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"ReactNode"})}),e.jsxs(r.td,{children:["Label content. Generates ",e.jsx(r.code,{children:"aria-labelledby"})," pointing to the label element."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"description"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"string"})}),e.jsxs(r.td,{children:["Description or hint text. Generates ",e.jsx(r.code,{children:"aria-describedby"})," pointing to the description element."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"aria-label"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"string"})}),e.jsxs(r.td,{children:["Explicit label string. When provided, uses ",e.jsx(r.code,{children:"aria-label"})," directly and ignores ",e.jsx(r.code,{children:"label"})," and ",e.jsx(r.code,{children:"description"}),"."]})]})]})]}),`
`,e.jsx(r.h2,{id:"returns",children:"Returns"}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Name"}),e.jsx(r.th,{children:"Description"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"ariaProps"})}),e.jsxs(r.td,{children:["Spread onto the control element (",e.jsx(r.code,{children:"aria-label"}),", ",e.jsx(r.code,{children:"aria-labelledby"}),", or ",e.jsx(r.code,{children:"aria-describedby"}),")."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"labelId"})}),e.jsx(r.td,{children:"Stable generated ID to set on the label element."})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"descriptionId"})}),e.jsx(r.td,{children:"Stable generated ID to set on the description element."})]})]})]}),`
`,e.jsx(r.h2,{id:"example",children:"Example"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-tsx",children:`import { useAriaLabelled } from '@capitaltg/vero';

function MyControl({ label, description, 'aria-label': ariaLabel }) {
  const { ariaProps, labelId, descriptionId } = useAriaLabelled({
    label,
    description,
    'aria-label': ariaLabel,
  });
  return (
    <div>
      {label && <span id={labelId}>{label}</span>}
      <input type="checkbox" {...ariaProps} />
      {description && <span id={descriptionId}>{description}</span>}
    </div>
  );
}
`})})]})}function m(n={}){const{wrapper:r}={...i(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(d,{...n})}):d(n)}export{m as default};

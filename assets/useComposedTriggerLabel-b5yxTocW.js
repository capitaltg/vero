import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as d}from"./index-DL7Mpk60.js";import{M as l}from"./index-CvnCaxNV.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-iUUNQPvq.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function t(n){const r={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...d(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{title:"Utilities/Hooks/useComposedTriggerLabel"}),`
`,e.jsx(r.h1,{id:"usecomposedtriggerlabel",children:"useComposedTriggerLabel"}),`
`,e.jsx(r.p,{children:`Names a button that shows a value, such as a picker's trigger, with its label and then the value: "Start date March 14, 2024". Vero's Autocomplete, Combobox, DatePicker, DateRangePicker and MultiSelect use it for their triggers.`}),`
`,e.jsxs(r.p,{children:["A ",e.jsx(r.code,{children:"<label for>"})," becomes a ",e.jsx(r.code,{children:"<button>"}),`'s whole accessible name and replaces its text, so without this hook screen readers would hear "Start date" but not the date. The hook returns an `,e.jsx(r.code,{children:"aria-labelledby"})," that lists, in order:"]}),`
`,e.jsxs(r.ol,{children:[`
`,e.jsxs(r.li,{children:["the ids in your ",e.jsx(r.code,{children:"aria-labelledby"}),", without the trigger's own id or the value's id;"]}),`
`,e.jsxs(r.li,{children:["the ids of the ",e.jsx(r.code,{children:"<label>"}),"s pointing at the trigger, found after it mounts;"]}),`
`,e.jsxs(r.li,{children:["a hidden element with your ",e.jsx(r.code,{children:"aria-label"}),", or the text of a ",e.jsx(r.code,{children:"<label>"})," that has no ",e.jsx(r.code,{children:"id"}),";"]}),`
`,e.jsx(r.li,{children:"the element showing the value."}),`
`]}),`
`,e.jsxs(r.p,{children:["With no label of any kind, it returns ",e.jsx(r.code,{children:"undefined"}),", and the name comes from the button's text, which is the value."]}),`
`,e.jsx(r.h2,{id:"parameters",children:"Parameters"}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Name"}),e.jsx(r.th,{children:"Type"}),e.jsx(r.th,{children:"Description"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"triggerRef"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"RefObject<HTMLElement | null>"})}),e.jsxs(r.td,{children:["The trigger. Its ",e.jsx(r.code,{children:"<label>"}),"s are found through ",e.jsx(r.code,{children:".labels"})," on a ",e.jsx(r.code,{children:"<button>"}),", or by matching ",e.jsx(r.code,{children:"id"})," on other elements."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"id"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"string"})}),e.jsxs(r.td,{children:["The trigger's ",e.jsx(r.code,{children:"id"}),". The labels are found again when it changes."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"aria-label"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"string"})}),e.jsxs(r.td,{children:["The trigger's own ",e.jsx(r.code,{children:"aria-label"}),", read before the value."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"aria-labelledby"})}),e.jsx(r.td,{children:e.jsx(r.code,{children:"string"})}),e.jsxs(r.td,{children:["The trigger's own ",e.jsx(r.code,{children:"aria-labelledby"}),", read before the value and any associated labels. Each id is read once."]})]})]})]}),`
`,e.jsxs(r.p,{children:[e.jsx(r.code,{children:"id"}),", ",e.jsx(r.code,{children:"aria-label"})," and ",e.jsx(r.code,{children:"aria-labelledby"})," are passed in one options object, the second argument."]}),`
`,e.jsx(r.h2,{id:"returns",children:"Returns"}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Name"}),e.jsx(r.th,{children:"Description"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"aria-labelledby"})}),e.jsxs(r.td,{children:["Set on the trigger, after spreading your other props, so it wins. ",e.jsx(r.code,{children:"undefined"})," when there's no label."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"valueId"})}),e.jsx(r.td,{children:"Stable generated ID to set on the element showing the value."})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"labelText"})}),e.jsxs(r.td,{children:["Label text with no element to point at: your ",e.jsx(r.code,{children:"aria-label"}),", or the text of a ",e.jsx(r.code,{children:"<label>"})," with no ",e.jsx(r.code,{children:"id"}),". ",e.jsx(r.code,{children:"undefined"})," when there's none."]})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"labelTextId"})}),e.jsxs(r.td,{children:["Stable generated ID to set on a ",e.jsx(r.code,{children:"hidden"})," element rendering ",e.jsx(r.code,{children:"labelText"}),", when there is any."]})]})]})]}),`
`,e.jsx(r.h2,{id:"what-the-trigger-reads",children:"What the trigger reads"}),`
`,e.jsx(r.p,{children:`For a trigger showing "March 14, 2024". The hook's tests check each of these names.`}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"When"}),e.jsx(r.th,{children:"Name read"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsxs(r.td,{children:["A ",e.jsx(r.code,{children:"<label for>"})," with an ",e.jsx(r.code,{children:"id"}),", such as FormItem's"]}),e.jsx(r.td,{children:'"Start date March 14, 2024"'})]}),e.jsxs(r.tr,{children:[e.jsxs(r.td,{children:["A ",e.jsx(r.code,{children:"<label for>"})," without an ",e.jsx(r.code,{children:"id"})]}),e.jsx(r.td,{children:'"Start date March 14, 2024"'})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:'aria-label="Start date"'})}),e.jsx(r.td,{children:'"Start date March 14, 2024"'})]}),e.jsxs(r.tr,{children:[e.jsxs(r.td,{children:[e.jsx(r.code,{children:"aria-labelledby"})," pointing at the label and at the trigger itself"]}),e.jsx(r.td,{children:'"Start date March 14, 2024"'})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"No label"}),e.jsx(r.td,{children:'"March 14, 2024"'})]})]})]}),`
`,e.jsx(r.h2,{id:"example",children:"Example"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-tsx",children:`import { useComposedTriggerLabel } from '@capitaltg/vero';
import { useRef } from 'react';

function DateTrigger({ value, ...props }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const labelling = useComposedTriggerLabel(triggerRef, {
    id: props.id,
    'aria-label': props['aria-label'],
    'aria-labelledby': props['aria-labelledby'],
  });

  return (
    <button
      ref={triggerRef}
      type="button"
      {...props}
      aria-labelledby={labelling['aria-labelledby']}
    >
      <span id={labelling.valueId}>{value}</span>
      {labelling.labelText ? (
        <span hidden id={labelling.labelTextId}>
          {labelling.labelText}
        </span>
      ) : null}
    </button>
  );
}
`})}),`
`,e.jsxs(r.p,{children:["Give the trigger an ",e.jsx(r.code,{children:"id"})," and point a ",e.jsx(r.code,{children:"<label htmlFor>"})," or FormItem at it, as with any form field."]})]})}function u(n={}){const{wrapper:r}={...d(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(t,{...n})}):t(n)}export{u as default};

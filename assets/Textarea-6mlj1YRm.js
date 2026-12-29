import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as h}from"./index-DL7Mpk60.js";import{M as x,D as m,C as p,a as u}from"./index-BKSLpQup.js";import{D as j,a as i,b as f,c as o,d as g,e as b,f as y,g as a,j as w,h as v,A as C}from"./DocsLayout--ssUYKY-.js";import{F as r}from"./FormItem-vjKPAYQj.js";import{T as n}from"./Textarea-DhNSaBP7.js";import{T as l,P as d}from"./Textarea.stories-BoABFwLW.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-ni4SPVwV.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./Label-CFw1f6S6.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./useAriaDisabled-CU2Z9b1S.js";const T=[{when:"In a FormItem, with text entered",name:"Comments",value:"Great service.",control:"textarea",example:e.jsx(r,{label:"Comments",children:e.jsx(n,{readOnly:!0,id:"comments",value:"Great service."})})},{when:"In a FormItem with hint text",name:"Comments",description:"Up to 500 characters.",control:"textarea",example:e.jsx(r,{hintText:"Up to 500 characters.",label:"Comments",children:e.jsx(n,{id:"comments"})})},{when:"In a FormItem with hint and error text",name:"Comments",description:"Up to 500 characters. Enter your comments.",control:"textarea",example:e.jsx(r,{errorText:"Enter your comments.",hintText:"Up to 500 characters.",label:"Comments",children:e.jsx(n,{id:"comments"})})},{when:"With an aria-label and no visible label",name:"Comments",control:"textarea",example:e.jsx(n,{"aria-label":"Comments"})},{when:"With no label (avoid)",name:"",control:"textarea",example:e.jsx(n,{})}];function c(t){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...h(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(x,{of:l}),`
`,e.jsx(s.h1,{id:"textarea",children:"Textarea"}),`
`,e.jsx(m,{of:l}),`
`,e.jsx(j,{}),`
`,e.jsxs(i,{id:"try-it",intro:"Change the values below to see how the textarea responds.",title:"Try it",children:[e.jsx(p,{of:d}),e.jsx(u,{of:d})]}),`
`,e.jsxs(i,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a multi-line text field and how to size it. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/text-input/",children:"USWDS text input guidance"}),", which covers text areas too. The ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Input"})," ","page has more guidance that applies to both."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(f,{children:[e.jsx(o,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"For free-form answers longer than a line or two"}),`, such as comments, a description of a
problem, or the reason for a request.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When users may want to paste in a long answer"}),`, such as a list or a paragraph from another
document.`]}),`
`]})}),e.jsx(o,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Short answers"}),`, such as a name or an email address: use an
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Input"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A choice from a fixed list:"})," use a ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-select--docs",children:"Select"}),` or a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-radiogroup--docs",children:"RadioGroup"}),"."]}),`
`]})})]}),e.jsx(g,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Give every textarea a visible label"}),`, with a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-formitem--docs",children:"FormItem"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Size it to the answer you expect."})," The height tells users how much to write. Set ",e.jsx(s.code,{children:"rows"}),`, or a
height with `,e.jsx(s.code,{children:"className"}),". It's at least 5rem tall."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Use ",e.jsx(s.code,{children:"isGrowable"})," when answers vary a lot in length."]}),` The textarea grows to fit the text, so
users don't have to scroll inside it. It also removes the resize handle.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say if there's a length limit"}),", in ",e.jsx(s.code,{children:"hintText"}),`, and show how much is left as users type.
Don't rely on `,e.jsx(s.code,{children:"maxLength"})," alone: it silently cuts off pasted text."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't use placeholder text in place of a hint."})," It disappears as soon as users type."]}),`
`]})]}),`
`,e.jsx(i,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(b,{})}),`
`,e.jsxs(i,{id:"accessibility",intro:"What the textarea handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(y,{children:[e.jsx(a,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["It's a native ",e.jsx(s.code,{children:"<textarea>"})]}),`, so it's a multi-line text box to assistive technology, and it
takes every standard attribute, such as `,e.jsx(s.code,{children:"rows"}),", ",e.jsx(s.code,{children:"required"})," and ",e.jsx(s.code,{children:"aria-describedby"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus is visible:"}),` a 3px ring in the focus color, set off from the field by a 3px gap, shows
when it's reached by keyboard. In Windows High Contrast mode an outline shows instead.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["When disabled with ",e.jsx(s.code,{children:"isDisabled"})," it stays focusable"]})," and is marked ",e.jsx(s.code,{children:"aria-disabled"}),`, so screen
reader users can still find it and hear that it's unavailable. Clicks don't focus it, and
typing, pasting and dropping text are blocked.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast"}),` (in the USWDS theme): the border is 6.7:1 against white, above the 3:1 that WCAG
requires for form controls, and placeholder text is 5.3:1. The focus ring is 3.2:1.`]}),`
`]})}),e.jsx(a,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Label it."}),` The textarea has no label of its own. Wrap it in a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-formitem--docs",children:"FormItem"})," with a string ",e.jsx(s.code,{children:"label"}),`, or point a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-label--docs",children:"Label"})," at its ",e.jsx(s.code,{children:"id"}),". Placeholder text isn't a label."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Give it an ",e.jsx(s.code,{children:"id"}),", and match FormItem's ",e.jsx(s.code,{children:"elementId"})," to it"]}),` if you set one. FormItem doesn't set
the id, so a mismatch leaves the textarea unlabeled
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/163",rel:"nofollow",children:"#163"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Mark required fields on the textarea."})," Set ",e.jsx(s.code,{children:"required"})," or ",e.jsx(s.code,{children:"aria-required"}),`. FormItem's
`,e.jsx(s.code,{children:"isRequired"}),` only adds an asterisk to the label
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/211",rel:"nofollow",children:"#211"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Make errors heard."})," FormItem's ",e.jsx(s.code,{children:"errorText"}),` is linked to the textarea, but it isn't announced
when it appears (`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/212",rel:"nofollow",children:"#212"}),`). Show errors on submit and
move focus to the first invalid field or an error summary.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Announce a character count politely"}),", if you add one: put it in an ",e.jsx(s.code,{children:'aria-live="polite"'}),`
region that updates after a pause in typing, not on every keystroke, and link it with
`,e.jsx(s.code,{children:"aria-describedby"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Prefer ",e.jsx(s.code,{children:"readOnly"})," to ",e.jsx(s.code,{children:"isDisabled"})]}),` when users need to review or copy the text: a disabled
textarea blocks the arrow keys and copying. Say why a field is disabled, in its hint text.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Check border contrast if you use the light or dark theme."}),` There the border is below the 3:1
WCAG requires (`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/125",rel:"nofollow",children:"#125"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/text-input/accessibility-tests/",rel:"nofollow",children:"USWDS text input accessibility tests"}),`
on your own form, including a screen reader pass.`]}),`
`]})}),e.jsx(w,{rows:T})]}),e.jsx(v,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+%28in%3Atitle+Textarea+OR+in%3Atitle+FormItem%29",rel:"nofollow",children:"all open accessibility issues for Textarea and FormItem"}),"."]})})]}),`
`,e.jsx(i,{id:"api-reference",intro:"The props declared in Vero's types. Standard HTML attributes aren't listed.",title:"API reference",children:e.jsx(C,{of:n})})]})}function K(t={}){const{wrapper:s}={...h(),...t.components};return s?e.jsx(s,{...t,children:e.jsx(c,{...t})}):c(t)}export{K as default};

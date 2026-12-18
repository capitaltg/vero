import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as p}from"./index-DL7Mpk60.js";import{M as x,D as m,C as u,a as j}from"./index-D6tHNSTu.js";import{D as g,a as o,b,c as r,d as f,e as w,f as y,g as a,j as v,h as A,A as k}from"./DocsLayout-CpYVK1ZM.js";import{F as l}from"./FormItem-vjKPAYQj.js";import{A as t}from"./Autocomplete-Dq5QvoE7.js";import{A as h,P as c}from"./Autocomplete.stories-Dbst0zkh.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Bh-5uoZ4.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./Label-CFw1f6S6.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./Button-KpNYx_KJ.js";import"./useAriaDisabled-CU2Z9b1S.js";import"./constants-jTWlLmnl.js";import"./index-CBgW3S2s.js";import"./CommandItem-C3ouA8LQ.js";import"./index-Dv9bFiIu.js";import"./index-71yw2hYF.js";import"./index-hTbK6lay.js";import"./index-BoHuSzbY.js";import"./index-BnbJOCzs.js";import"./index-CdK1fS8A.js";import"./index-CE4V37Zw.js";import"./CommandList-RSLSIx7z.js";import"./FormValueInput-DTcUft2h.js";import"./Popover-DCIXAHzR.js";import"./index-CKgN0I7c.js";import"./index-eyHDLC5v.js";import"./chevrons-up-down-CPJXHd7n.js";import"./index-D2Jrw3qQ.js";const D=[{value:"react",label:"React"},{value:"vue",label:"Vue"}],i={options:D,getOptionValue:n=>n.value,getOptionLabel:n=>n.label,onChange:()=>{}},C=[{when:"In a FormItem, with an option chosen",name:"Framework React selected",example:e.jsx(l,{label:"Framework",children:e.jsx(t,{id:"framework",value:"react",...i})})},{when:"In a FormItem, with nothing chosen",name:"Framework Select an option...",example:e.jsx(l,{label:"Framework",children:e.jsx(t,{id:"framework",value:"",...i})})},{when:"With an aria-label and no visible label",name:"Framework React selected",example:e.jsx(t,{"aria-label":"Framework",value:"react",...i})},{when:"With no label (avoid)",name:"React selected",example:e.jsx(t,{value:"react",...i})}];function d(n){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...p(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(x,{of:h}),`
`,e.jsx(s.h1,{id:"autocomplete",children:"Autocomplete"}),`
`,e.jsx(m,{of:h}),`
`,e.jsx(g,{}),`
`,e.jsxs(o,{id:"try-it",intro:"Change the values below to see how the autocomplete responds.",title:"Try it",children:[e.jsx(u,{of:c}),e.jsx(j,{of:c})]}),`
`,e.jsxs(o,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use an autocomplete, which of Vero's other list inputs to use instead, and how to set one up. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/combo-box/",children:"USWDS combo box guidance"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(b,{children:[e.jsx(r,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To choose one option from a long list"}),`, more than about 15, where typing a few letters is
faster than scrolling.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When the options come from a server"}),`, such as searching for a person or a library. Pass
`,e.jsx(s.code,{children:"loadOptions"}),", and it fetches matches as the user types."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When options need more than a line of text"}),`, such as a name with an email address. Use
`,e.jsx(s.code,{children:"renderOption"})," and ",e.jsx(s.code,{children:"renderValue"}),"."]}),`
`]})}),e.jsx(r,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"About 7 to 15 options:"})," use a ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-select--docs",children:"Select"}),`. Fewer than
seven: use a `,e.jsx(s.a,{href:"?path=/docs/inputs-forms-radiogroup--docs",children:"RadioGroup"}),`. USWDS found problems with
combo boxes in testing with assistive technology users, and suggests a select where one will do.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["A static list of ",e.jsx(s.code,{children:"value"})," and ",e.jsx(s.code,{children:"label"})," options:"]}),`
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-combobox--docs",children:"Combobox"}),` takes them directly, but Autocomplete with
`,e.jsx(s.code,{children:"options"}),` announces the number of matches and the chosen option to screen readers as they
change, which Combobox doesn't yet do. Prefer Autocomplete where screen reader users are a priority.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"More than one option can be chosen:"}),` use a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-multiselect--docs",children:"MultiSelect"}),`, or a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-checkboxgroup--docs",children:"CheckboxGroup"})," for a short list."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The field asks for the user's own details"}),`, such as their name or country: use an
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Input"})," with ",e.jsx(s.code,{children:"autoComplete"}),`, so browsers can fill it in
(see `,e.jsx(s.a,{href:"#accessibility-your-responsibility",children:"Your responsibility"}),")."]}),`
`]})})]}),e.jsx(f,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Give it a visible label."})," The placeholder on the trigger disappears once an option is chosen."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Pass ",e.jsx(s.code,{children:"getOptionValue"})," and ",e.jsx(s.code,{children:"getOptionLabel"}),"."]})," Without ",e.jsx(s.code,{children:"getOptionValue"}),`, every option's value is
an empty string. The search on static `,e.jsx(s.code,{children:"options"})," matches the label from ",e.jsx(s.code,{children:"getOptionLabel"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use option labels users will type"}),`, and include familiar alternatives, such as "District of
Columbia (DC)".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say how many letters start a search."})," With ",e.jsx(s.code,{children:"loadOptions"}),`, nothing is fetched until the user
types `,e.jsx(s.code,{children:"minSearch"}),` characters (2 by default). Say so in hint text, such as "Type at least 2
letters".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Word the messages for your data."})," Set ",e.jsx(s.code,{children:"emptyMessage"}),", ",e.jsx(s.code,{children:"loadingMessage"})," and ",e.jsx(s.code,{children:"errorMessage"}),`,
such as "No libraries found". Only the first `,e.jsx(s.code,{children:"maxSuggestions"}),` matches (10 by default) are shown,
so a message such as "Type more to narrow the list" helps with large sets.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use a good default."})," If most users choose the same option, pass it as the ",e.jsx(s.code,{children:"value"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't act on a change."}),` Don't submit the form or go to another page when an option is chosen.
Use a submit button.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Avoid dependent options."})," Don't change one field's options based on another field."]}),`
`]})]}),`
`,e.jsx(o,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(w,{})}),`
`,e.jsxs(o,{id:"accessibility",intro:"What the autocomplete handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(y,{children:[e.jsx(a,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The trigger is a button"})," with ",e.jsx(s.code,{children:"aria-expanded"})," and ",e.jsx(s.code,{children:'aria-haspopup="listbox"'}),`. It opens a
popover with a search field and a list. The search field follows the
`,e.jsx(s.a,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/combobox/",rel:"nofollow",children:"WAI-ARIA combobox pattern"}),": a ",e.jsx(s.code,{children:"combobox"}),`
that controls a `,e.jsx(s.code,{children:"listbox"})," of ",e.jsx(s.code,{children:"option"}),"s, with ",e.jsx(s.code,{children:"aria-activedescendant"}),` on the highlighted option.
The search field is named by the `,e.jsx(s.code,{children:"placeholder"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The label and the chosen option are both read."})," With a ",e.jsx(s.code,{children:"FormItem"})," or ",e.jsx(s.code,{children:"<label htmlFor>"}),`, the
trigger's name is the label, the chosen option and "selected", such as "Country Mexico
selected". Your own `,e.jsx(s.code,{children:"aria-labelledby"})," or ",e.jsx(s.code,{children:"aria-label"})," is combined the same way."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Changes are announced."}),` A polite live region reads the number of matches and how to browse
them, the highlighted option, the chosen option, and the loading, empty and error messages. In
the list, the chosen option has hidden "(current selection)" text, and each option has its
position (`,e.jsx(s.code,{children:"aria-posinset"})," and ",e.jsx(s.code,{children:"aria-setsize"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keyboard:"}),` Enter, Space or Down Arrow opens the list and moves focus to the search field.
Up and Down Arrow move the highlight. Enter chooses the highlighted option, closes the list and
returns focus to the trigger. Escape closes it without a change. Delete or Backspace on the
trigger clears the value, and the Clear button returns focus to the trigger.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.code,{children:"FormItem"}),"'s ",e.jsx(s.code,{children:"aria-describedby"})]})," is added to any you pass."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When disabled it stays focusable"})," and is marked ",e.jsx(s.code,{children:"aria-disabled"}),`, so screen reader users can
still find it. Clicks, Enter, Space and the arrow keys don't open it.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.code,{children:"required"})," blocks the form until an option is chosen"]}),", unless the form has ",e.jsx(s.code,{children:"noValidate"}),`. The
browser shows its message at the trigger and moves focus to it.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus is visible:"})," a ring around the trigger, and an outline in Windows High Contrast mode."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"}),` the trigger's border is 6.7:1 against white and the placeholder text 5.3:1. The
highlighted option's text is 5.1:1 against its background.`]}),`
`]})}),e.jsx(a,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Always give it a visible label"}),", with ",e.jsx(s.code,{children:"FormItem"})," or a ",e.jsx(s.code,{children:"<label htmlFor>"}),", and an ",e.jsx(s.code,{children:"id"}),` on the
autocomplete.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Write the ",e.jsx(s.code,{children:"placeholder"})," as an instruction"]}),`, such as "Search for a library". It also names the
search field, so screen reader users hear it when the list opens.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Pass ",e.jsx(s.code,{children:"getOptionLabel"})," with ",e.jsx(s.code,{children:"renderOption"}),"."]})," The announcements use ",e.jsx(s.code,{children:"getOptionLabel"}),` (or the
value), not what `,e.jsx(s.code,{children:"renderOption"})," draws."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show that an option is required in the label"}),", such as with FormItem's ",e.jsx(s.code,{children:"isRequired"}),`. The
trigger is a button, which can't be marked `,e.jsx(s.code,{children:"aria-required"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show your own error messages."})," Set ",e.jsx(s.code,{children:"noValidate"}),` on the form, check for a value on submit and
show the message with FormItem's `,e.jsx(s.code,{children:"errorText"}),`, which links it to the trigger and sets
`,e.jsx(s.code,{children:"aria-invalid"}),`. It stays on the page, where the browser's message disappears after a moment and
isn't announced the same way everywhere. Without `,e.jsx(s.code,{children:"noValidate"}),", ",e.jsx(s.code,{children:"required"}),` blocks the form with
the browser's message instead, and your submit handler doesn't run.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't use it for the user's own details."})," There's no way to set an ",e.jsx(s.code,{children:"autocomplete"}),` token, so
browsers can't fill it in (`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/127",rel:"nofollow",children:"#127"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Tell keyboard users how to leave the list"}),` if they're likely to be new to it. For now, Tab
doesn't close the open list or move on; Escape or choosing an option does
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/253",rel:"nofollow",children:"#253"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Expect no visible highlight in Windows High Contrast mode."}),` For now, the highlighted option
looks the same as the others in that mode
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/252",rel:"nofollow",children:"#252"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/combo-box/accessibility-tests/",rel:"nofollow",children:"USWDS combo box accessibility tests"}),`
on your own form, including a screen reader pass. The live region's announcements can sound
different in each screen reader.`]}),`
`]})}),e.jsx(v,{rows:C})]}),e.jsx(A,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+Autocomplete",rel:"nofollow",children:"all open accessibility issues for Autocomplete"}),`.
Earlier audit findings are tracked in `,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/123",rel:"nofollow",children:"#123"}),"."]})})]}),`
`,e.jsx(o,{id:"api-reference",intro:"The props declared in Vero's types. Other button attributes aren't listed.",title:"API reference",children:e.jsx(k,{of:t})})]})}function ue(n={}){const{wrapper:s}={...p(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(d,{...n})}):d(n)}export{ue as default};

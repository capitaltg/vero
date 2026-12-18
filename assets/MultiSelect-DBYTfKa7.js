import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as m}from"./index-DL7Mpk60.js";import{M as x,D as u,C as j,a as g}from"./index-CvnCaxNV.js";import{D as b,a as i,b as f,c as l,d as w,e as y,f as v,g as c,j as S,h as C,A as k}from"./DocsLayout-Cp9-mqMz.js";import{M as t}from"./MultiSelect-C68Kz3c3.js";import{F as a}from"./FormItem-vjKPAYQj.js";import{M as h,P as d}from"./MultiSelect.stories-p_M4G_8M.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-iUUNQPvq.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./useAriaDisabled-BVkOu7OW.js";import"./useComposedTriggerLabel-Di10EQ3a.js";import"./styles-DnVuGKPq.js";import"./index-CKgN0I7c.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./constants-jTWlLmnl.js";import"./index-CBgW3S2s.js";import"./CommandItem-C3ouA8LQ.js";import"./index-Dv9bFiIu.js";import"./index-hTbK6lay.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-CE4V37Zw.js";import"./CommandGroup-B87sUfF1.js";import"./CommandList-RSLSIx7z.js";import"./filter-BmsFAAzm.js";import"./Popover-DCIXAHzR.js";import"./chevrons-up-down-CPJXHd7n.js";import"./Label-CFw1f6S6.js";import"./A11yDebugHarness-CvY3sIf7.js";const n=[{value:"react",label:"React"},{value:"vue",label:"Vue"}],r=()=>{},A=[{when:"In a FormItem, with two options chosen",name:"Topics React, Vue",example:e.jsx(a,{label:"Topics",children:e.jsx(t,{id:"topics",options:n,value:["react","vue"],onChange:r})})},{when:"In a FormItem, with nothing chosen",name:"Topics Select items...",example:e.jsx(a,{label:"Topics",children:e.jsx(t,{id:"topics",options:n,value:[],onChange:r})})},{when:"In a FormItem, disabled",name:"Topics React, Vue",example:e.jsx(a,{label:"Topics",children:e.jsx(t,{isDisabled:!0,id:"topics",options:n,value:["react","vue"],onChange:r})})},{when:"With an aria-label and no visible label",name:"Topics React",example:e.jsx(t,{"aria-label":"Topics",options:n,value:["react"],onChange:r})},{when:"With no label (avoid)",name:"React, Vue",example:e.jsx(t,{options:n,value:["react","vue"],onChange:r})}];function p(o){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...m(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(x,{of:h}),`
`,e.jsx(s.h1,{id:"multiselect",children:"MultiSelect"}),`
`,e.jsx(u,{of:h}),`
`,e.jsx(b,{}),`
`,e.jsxs(i,{id:"try-it",intro:"Change the values below to see how the multi-select responds.",title:"Try it",children:[e.jsx(j,{of:d}),e.jsx(g,{of:d})]}),`
`,e.jsxs(i,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a multi-select and which of Vero's other list inputs to use instead. USWDS has no multi-select component, and its"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/select/",children:"select guidance"})," recommends checkboxes for choosing several options, so this guidance is written for Vero."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(f,{children:[e.jsx(l,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To choose several options from a long list"}),`, more than about 15, where checkboxes would take
up too much space, such as tagging a record with topics.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When users know what they're looking for"})," and can find it by typing."]}),`
`]})}),e.jsx(l,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A short list:"})," use a ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-checkboxgroup--docs",children:"CheckboxGroup"}),`. Every
option is visible, checkboxes are familiar, and it's better supported by screen readers (see
`,e.jsx(s.a,{href:"#accessibility-your-responsibility",children:"Your responsibility"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Only one option can be chosen:"})," use a ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-select--docs",children:"Select"}),` for up
to about 15 options, or `,e.jsx(s.a,{href:"?path=/docs/data-display-autocomplete--docs",children:"Autocomplete"}),` or
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-combobox--docs",children:"Combobox"})," for a longer list."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Options come from a server as the user types:"}),` MultiSelect needs every option up front.
Autocomplete can fetch options, but chooses only one.`]}),`
`]})})]}),e.jsx(w,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say that more than one can be chosen."}),' Add "Select all that apply" to the label or hint text.']}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use option labels users will type."})," The search matches each option's ",e.jsx(s.code,{children:"label"})," and ",e.jsx(s.code,{children:"value"}),`,
ignoring case, so with `,e.jsx(s.code,{children:"value: 'mx'"})," and ",e.jsx(s.code,{children:"label: 'Mexico'"}),`, typing "Mexi" or "mx" finds it.
Use `,e.jsx(s.code,{children:"filter"})," for anything more."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep option labels short."}),` Each chosen option shows as a chip on the trigger, and the trigger
grows as chips wrap.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Order options logically"}),", such as alphabetically or by how often they're chosen."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Word the search for your data."})," Set ",e.jsx(s.code,{children:"searchPlaceholder"})," and ",e.jsx(s.code,{children:"emptyMessage"}),`, such as "Search
topics" and "No topics found".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Check limits yourself."}),` If users must choose at least one, or no more than a few, check on
submit and say so in the label.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't act on a change."}),` The list stays open as options are chosen. Wait for a submit button
before doing anything with the values.`]}),`
`]})]}),`
`,e.jsx(i,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(y,{})}),`
`,e.jsxs(i,{id:"accessibility",intro:"What the multi-select handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(v,{children:[e.jsx(c,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The trigger is a button"})," (",e.jsx(s.code,{children:'role="button"'}),") with ",e.jsx(s.code,{children:"aria-expanded"})," and ",e.jsx(s.code,{children:"aria-haspopup"}),`. Its
name is its label and then the chosen options, such as "Topics React, Vue", or the placeholder
when nothing is chosen. A `,e.jsx(s.code,{children:"FormItem"})," or ",e.jsx(s.code,{children:"<label htmlFor>"})," pointed at its ",e.jsx(s.code,{children:"id"}),` names it, and
your own `,e.jsx(s.code,{children:"aria-labelledby"})," or ",e.jsx(s.code,{children:"aria-label"}),` is read the same way. Clicking the label doesn't
move focus to it, because the trigger isn't a `,e.jsx(s.code,{children:"<button>"}),`
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/248",rel:"nofollow",children:"#248"}),`). It opens a popover with a search field
and a list. The search field follows the
`,e.jsx(s.a,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/combobox/",rel:"nofollow",children:"WAI-ARIA combobox pattern"}),": a ",e.jsx(s.code,{children:"combobox"}),`
that controls a `,e.jsx(s.code,{children:"listbox"})," of ",e.jsx(s.code,{children:"option"}),"s, with ",e.jsx(s.code,{children:"aria-activedescendant"})," on the highlighted option."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keyboard:"}),` Enter or Space opens the list and moves focus to the search field. Typing filters
the list, and Up and Down Arrow move the highlight. Enter chooses or unchooses the highlighted
option and keeps the list open. Escape or Tab closes it and returns focus to the trigger.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Each chip has a remove button"}),`, named "Remove" and the option's label. Tab reaches it, and
Enter or Space removes the option. Focus then moves to the next chip, or to the trigger when
none is left.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When disabled the trigger stays focusable"})," and is marked ",e.jsx(s.code,{children:"aria-disabled"}),`, so screen reader
users can still find it. Clicks, Enter, Space and the arrow keys don't open it.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus is visible"}),` on the trigger and on each remove button, including in Windows High
Contrast mode.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"}),` the trigger's border is 6.7:1 against white, chip text 13.8:1 and the remove icon
3.1:1 against the chip. A chosen option's box is 6.7:1.`]}),`
`]})}),e.jsx(c,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Always give it a visible label"}),", with ",e.jsx(s.code,{children:"FormItem"})," or a ",e.jsx(s.code,{children:"<label htmlFor>"}),", and an ",e.jsx(s.code,{children:"id"}),` on the
multi-select. If you pass `,e.jsx(s.code,{children:"aria-labelledby"}),` with the label's id, as this page advised before,
you can remove it. It still works, and the label is read once.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Prefer a CheckboxGroup where screen reader users are a priority."}),` For now, the search field
has no accessible name (`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/246",rel:"nofollow",children:"#246"}),`), the list doesn't
say which options are chosen (`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/247",rel:"nofollow",children:"#247"}),`), and the
remove buttons are nested inside the trigger, where some screen readers may not reach them
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/248",rel:"nofollow",children:"#248"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Validate a required multi-select yourself."})," ",e.jsx(s.code,{children:"required"}),` doesn't stop the form from submitting,
and the trigger isn't marked required
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/245",rel:"nofollow",children:"#245"}),`). Show the requirement in the label, check
the value on submit, and show the error with `,e.jsx(s.code,{children:"FormItem"}),"'s ",e.jsx(s.code,{children:"errorText"}),`, which sets
`,e.jsx(s.code,{children:"aria-describedby"})," and ",e.jsx(s.code,{children:"aria-invalid"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Expect weak cues in the list."}),` For now, the empty boxes next to unchosen options are 2.3:1
against white, below the 3:1 WCAG requires
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/251",rel:"nofollow",children:"#251"}),`), and the highlighted option looks the same
as the others in Windows High Contrast mode
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/252",rel:"nofollow",children:"#252"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page,"}),` with the keyboard and a screen reader. USWDS has no multi-select, so
there are no USWDS accessibility tests to follow; the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/combo-box/accessibility-tests/",rel:"nofollow",children:"USWDS combo box accessibility tests"}),`
cover most of the same ground.`]}),`
`]})}),e.jsx(S,{rows:A})]}),e.jsx(C,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+MultiSelect",rel:"nofollow",children:"all open accessibility issues for MultiSelect"}),"."]})})]}),`
`,e.jsx(i,{id:"api-reference",intro:"The props declared in Vero's types. Standard HTML attributes aren't listed.",title:"API reference",children:e.jsx(k,{of:t})})]})}function je(o={}){const{wrapper:s}={...m(),...o.components};return s?e.jsx(s,{...o,children:e.jsx(p,{...o})}):p(o)}export{je as default};

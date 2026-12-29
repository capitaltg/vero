import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as x}from"./index-DL7Mpk60.js";import{M as m,D as u,C as j,a as g}from"./index-BKSLpQup.js";import{D as f,a as r,b,c as d,d as w,e as y,f as v,g as l,j as k,h as C,A as D}from"./DocsLayout--ssUYKY-.js";import{F as o}from"./FormItem-vjKPAYQj.js";import{D as n,a as h,P as c}from"./DateInput.stories-YoFncmkc.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-ni4SPVwV.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./Label-CFw1f6S6.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./storybook-Bgs9PuzA.js";import"./format-BCCcfMdQ.js";import"./Calendar-7h1ZNMez.js";import"./constants-jTWlLmnl.js";import"./index-CBgW3S2s.js";import"./chevron-right-Dw3Smd9x.js";import"./Button-KpNYx_KJ.js";import"./useAriaDisabled-CU2Z9b1S.js";import"./experimental-VNRjj4Pl.js";import"./index-CKgN0I7c.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./Input-CJFNPFSC.js";import"./Popover-DCIXAHzR.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-hTbK6lay.js";import"./index-CE4V37Zw.js";const i=new Date(2024,2,14),s=()=>{},S=[{when:"Text field, in a FormItem with hint text, with a date entered",name:"Start date",value:"03/14/2024",description:"For example: 03/14/2024",control:'input[type="text"]',example:e.jsx(o,{hintText:"For example: 03/14/2024",label:"Start date",children:e.jsx(n,{id:"start",value:i,onChange:s})})},{when:"Text field, in a FormItem with hint text, with no date entered",name:"Start date",value:"",description:"For example: 03/14/2024",control:'input[type="text"]',example:e.jsx(o,{hintText:"For example: 03/14/2024",label:"Start date",children:e.jsx(n,{id:"start",onChange:s})})},{when:"Text field, with an aria-label and no visible label",name:"Start date",value:"03/14/2024",control:'input[type="text"]',example:e.jsx(n,{"aria-label":"Start date",value:i,onChange:s})},{when:"Text field, with no label (avoid)",name:"",value:"03/14/2024",control:'input[type="text"]',example:e.jsx(n,{value:i,onChange:s})},{when:"Calendar button, in a FormItem, with a date entered",name:"Start date Change date, March 14, 2024",control:"button",example:e.jsx(o,{hintText:"For example: 03/14/2024",label:"Start date",children:e.jsx(n,{id:"start",value:i,onChange:s})})},{when:"Calendar button, in a FormItem, with no date entered",name:"Start date Choose date",control:"button",example:e.jsx(o,{hintText:"For example: 03/14/2024",label:"Start date",children:e.jsx(n,{id:"start",onChange:s})})},{when:"Calendar button, with an aria-label and no visible label",name:"Start date Change date, March 14, 2024",control:"button",example:e.jsx(n,{"aria-label":"Start date",value:i,onChange:s})},{when:"Calendar button, with no label (avoid)",name:"Change date, March 14, 2024",control:"button",example:e.jsx(n,{value:i,onChange:s})}];function p(a){const t={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...x(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(m,{of:h}),`
`,e.jsx(t.h1,{id:"dateinput",children:"DateInput"}),`
`,e.jsx(u,{of:h}),`
`,e.jsx(f,{}),`
`,e.jsxs(r,{id:"try-it",intro:"Change the values below to see how the date input responds.",title:"Try it",children:[e.jsx(j,{of:c}),e.jsx(g,{of:c})]}),`
`,e.jsxs(r,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a date input, and how to set it up. Adapted from the"," ",e.jsx(t.a,{href:"https://designsystem.digital.gov/components/date-picker/",children:"USWDS date picker guidance"}),", which describes the same pattern: a text field with a calendar button."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(b,{children:[e.jsx(d,{kind:"use",children:e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Users need to enter one date and may want to type it"}),`, such as an appointment or a
deadline. Typing is quicker for many users, and some, including some screen reader and voice
users, find it easier than a calendar.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Seeing a calendar helps some users"}),`, such as when the day of the week matters. The button
offers one without forcing it.`]}),`
`]})}),e.jsx(d,{kind:"avoid",children:e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"A date users know by heart"}),`, such as a date of birth: use separate month, day and year
`,e.jsx(t.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Inputs"}),`. A calendar doesn't help, and three fields
avoid any confusion over the order.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"A start and an end date:"}),` use a
`,e.jsx(t.a,{href:"?path=/docs/data-display-daterangepicker--docs",children:"DateRangePicker"}),"."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Only a calendar is wanted"}),`, with no typing, such as picking from a few available days: use
a `,e.jsx(t.a,{href:"?path=/docs/data-display-datepicker--docs",children:"DatePicker"}),"."]}),`
`]})})]}),e.jsx(w,{id:"usability",children:"Usability guidance"}),e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Show the format in hint text"}),`, such as "For example: 03/14/2024", above the field. Don't
rely on a placeholder: it disappears once the user types, and its low contrast is hard to
read.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Use the format your users expect."})," ",e.jsx(t.code,{children:"MM/dd/yyyy"}),` is the US default. For an international
audience, consider separate fields instead, so the order can't be misread.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Let the mask do the separators."}),` Users type digits and each separator is added as soon as
the part before it is complete: `,e.jsx(t.code,{children:"12"})," gives ",e.jsx(t.code,{children:"12/"}),`. A month or day that can only be one digit
is complete at once: `,e.jsx(t.code,{children:"3"})," gives ",e.jsx(t.code,{children:"03/"}),", so ",e.jsx(t.code,{children:"3 4 2024"})," gives ",e.jsx(t.code,{children:"03/04/2024"}),". A ",e.jsx(t.code,{children:"1"}),` waits, as it
could start `,e.jsx(t.code,{children:"12"}),", and typing ",e.jsx(t.code,{children:"1/"})," gives ",e.jsx(t.code,{children:"01/"}),`. A whole
date pasted, dropped or filled in by the browser, such as `,e.jsx(t.code,{children:"2024-03-14"})," or ",e.jsx(t.code,{children:"3/14/2024"}),`, is
converted to the format.`]}),`
`,e.jsxs(t.li,{children:[e.jsxs(t.strong,{children:["Limit the dates with ",e.jsx(t.code,{children:"minDate"}),", ",e.jsx(t.code,{children:"maxDate"})," and ",e.jsx(t.code,{children:"excludeDates"})]}),`, and explain the limits in
hint text, such as "A weekday in the next 30 days". The calendar disables other days, and a
typed one gives the status `,e.jsx(t.code,{children:"unavailable"}),"."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Check the date when the user leaves the field"}),", not while they type. Use ",e.jsx(t.code,{children:"onChange"}),`'s
`,e.jsx(t.code,{children:"details.status"}),` to say what's wrong: "Enter the full date", "Enter a real date", or what's
allowed. Show the message with FormItem's `,e.jsx(t.code,{children:"errorText"}),`. Moving from the input to its own
calendar button isn't leaving the field; the With validation example shows how to skip it.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Keep the field the width of a date."}),` A short field signals a short answer; wrap it in a
container such as `,e.jsx(t.code,{children:"max-w-xs"}),"."]}),`
`,e.jsx(t.li,{children:e.jsx(t.strong,{children:"Don't submit the form or start another action when a date is entered or picked."})}),`
`]})]}),`
`,e.jsx(r,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(y,{})}),`
`,e.jsxs(r,{id:"accessibility",intro:"What the date input handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(v,{children:[e.jsx(l,{kind:"built-in",children:e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"It's a native text input"}),", so its ",e.jsx(t.code,{children:"<label>"}),", ",e.jsx(t.code,{children:"aria-describedby"})," and ",e.jsx(t.code,{children:"aria-invalid"}),` from a
`,e.jsx(t.a,{href:"?path=/docs/inputs-forms-formitem--docs",children:"FormItem"})," work as on any text field."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"The browser's form validation checks the date."})," ",e.jsx(t.code,{children:"required"}),` blocks an empty field, and a
part-typed, impossible or unavailable date is blocked too, with a short message such as
"Enter a real date." A form with `,e.jsx(t.code,{children:"noValidate"})," skips this, so check ",e.jsx(t.code,{children:"details.status"})," yourself."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"The mask adds no placeholder characters"}),`, such as underscores, which screen readers
would read out. It does add the zeros and separators it fills in, so a screen reader may echo
`,e.jsx(t.code,{children:"03/"})," where the user typed ",e.jsx(t.code,{children:"3"}),". ",e.jsx(t.code,{children:'inputMode="numeric"'})," brings up a number keypad on phones, and ",e.jsx(t.code,{children:"maxLength"}),`
stops typing at a full date.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"The calendar button is a separate tab stop"}),` after the input, so keyboard users can type
and never open it. Its name is the field's label followed by what it does: "Appointment date
Choose date", or "Appointment date Change date, March 14, 2024" once a date is set, so several
date inputs on a page can be told apart.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:'The calendar opens as a dialog named "Choose date"'}),`, with focus on the selected day, or
today. The keyboard works as in
`,e.jsx(t.a,{href:"?path=/docs/data-display-datepicker--docs#accessibility-built-in",children:"DatePicker"}),`. Picking a day
fills in the input, closes the calendar and returns focus to the button, which then reads the
date. Escape closes it without a change.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"When disabled, the input and the button stay focusable"})," and are marked ",e.jsx(t.code,{children:"aria-disabled"}),`, so
screen reader users can still find them. Typing, pasting and the calendar are blocked.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Contrast:"})," the input's border is 6.7:1 against white, as on ",e.jsx(t.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Input"}),`,
and the calendar matches DatePicker's.`]}),`
`]})}),e.jsx(l,{kind:"your-responsibility",children:e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Give it a visible label"}),", with a FormItem or a ",e.jsx(t.code,{children:"<label for>"})," pointing at its ",e.jsx(t.code,{children:"id"}),"."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Show the format in hint text."}),` The mask doesn't tell screen reader users the order, and a
placeholder isn't a substitute.`]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Write errors that say how to fix the date"}),", using ",e.jsx(t.code,{children:"details.status"}),`, and show them with
FormItem's `,e.jsx(t.code,{children:"errorText"}),", which sets ",e.jsx(t.code,{children:"aria-invalid"})," and links the message to the input."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Explain unavailable dates in hint text."})," The calendar disables them without saying why."]}),`
`,e.jsxs(t.li,{children:[e.jsxs(t.strong,{children:["Set ",e.jsx(t.code,{children:"autoComplete"})," when the browser can fill the date in"]}),", such as ",e.jsx(t.code,{children:"bday"}),` for a date of
birth. It's `,e.jsx(t.code,{children:"off"})," by default, so the browser doesn't offer unrelated dates."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(t.a,{href:"https://designsystem.digital.gov/components/date-picker/accessibility-tests/",rel:"nofollow",children:"USWDS date picker accessibility tests"}),`
on your own form, including a screen reader pass.`]}),`
`]})}),e.jsx(k,{rows:S})]}),e.jsx(C,{children:e.jsxs(t.p,{children:[`For an accessibility review, see
`,e.jsx(t.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+DateInput",rel:"nofollow",children:"all open accessibility issues for DateInput"}),"."]})})]}),`
`,e.jsx(r,{id:"api-reference",intro:"The props declared in Vero's types. Other input attributes, such as onBlur and autoComplete, aren't listed.",title:"API reference",children:e.jsx(D,{of:n})})]})}function me(a={}){const{wrapper:t}={...x(),...a.components};return t?e.jsx(t,{...a,children:e.jsx(p,{...a})}):p(a)}export{me as default};

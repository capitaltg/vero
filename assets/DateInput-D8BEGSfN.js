import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as c}from"./index-DL7Mpk60.js";import{M as h,D as l,C as p,a as x}from"./index-B63_tuo6.js";import{D as u,a as n,b as j,c as i,d as m,e as f,f as g,g as a,h as y,A as b}from"./DocsLayout-B6WmvgGv.js";import{D as r,P as d,a as w}from"./DateInput.stories-CzXLIxcW.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-b-_6_BAu.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./storybook-Bgs9PuzA.js";import"./format-BCCcfMdQ.js";import"./Button-CuNIfHb9.js";import"./useAriaDisabled-BVkOu7OW.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./constants-jTWlLmnl.js";import"./styles-DnVuGKPq.js";import"./index-CBgW3S2s.js";import"./Calendar-CKOGHpd9.js";import"./chevron-right-Dw3Smd9x.js";import"./Popover-B8bE1SQc.js";import"./index-FidpTGXB.js";import"./index-BZ_7vENU.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-hTbK6lay.js";import"./index-CE4V37Zw.js";import"./experimental-VNRjj4Pl.js";import"./Input-BjeEkKn3.js";import"./FormItem-vjKPAYQj.js";import"./Label-CFw1f6S6.js";function o(t){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...c(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(h,{of:r}),`
`,e.jsx(s.h1,{id:"dateinput",children:"DateInput"}),`
`,e.jsx(l,{of:r}),`
`,e.jsx(u,{}),`
`,e.jsxs(n,{id:"try-it",intro:"Change the values below to see how the date input responds.",title:"Try it",children:[e.jsx(p,{of:d}),e.jsx(x,{of:d})]}),`
`,e.jsxs(n,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a date input, and how to set it up. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/date-picker/",children:"USWDS date picker guidance"}),", which describes the same pattern: a text field with a calendar button."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(j,{children:[e.jsx(i,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Users need to enter one date and may want to type it"}),`, such as an appointment or a
deadline. Typing is quicker for many users, and some, including some screen reader and voice
users, find it easier than a calendar.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Seeing a calendar helps some users"}),`, such as when the day of the week matters. The button
offers one without forcing it.`]}),`
`]})}),e.jsx(i,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A date users know by heart"}),`, such as a date of birth: use separate month, day and year
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Inputs"}),`. A calendar doesn't help, and three fields
avoid any confusion over the order.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A start and an end date:"}),` use a
`,e.jsx(s.a,{href:"?path=/docs/data-display-daterangepicker--docs",children:"DateRangePicker"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Only a calendar is wanted"}),`, with no typing, such as picking from a few available days: use
a `,e.jsx(s.a,{href:"?path=/docs/data-display-datepicker--docs",children:"DatePicker"}),"."]}),`
`]})})]}),e.jsx(m,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show the format in hint text"}),`, such as "For example: 03/14/2024", above the field. Don't
rely on a placeholder: it disappears once the user types, and its low contrast is hard to
read.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use the format your users expect."})," ",e.jsx(s.code,{children:"MM/dd/yyyy"}),` is the US default. For an international
audience, consider separate fields instead, so the order can't be misread.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Let the mask do the separators."}),` Users type digits and each separator is added as soon as
the part before it is complete: `,e.jsx(s.code,{children:"12"})," gives ",e.jsx(s.code,{children:"12/"}),`. A month or day that can only be one digit
is complete at once: `,e.jsx(s.code,{children:"3"})," gives ",e.jsx(s.code,{children:"03/"}),", so ",e.jsx(s.code,{children:"3 4 2024"})," gives ",e.jsx(s.code,{children:"03/04/2024"}),". A ",e.jsx(s.code,{children:"1"}),` waits, as it
could start `,e.jsx(s.code,{children:"12"}),", and typing ",e.jsx(s.code,{children:"1/"})," gives ",e.jsx(s.code,{children:"01/"}),`. A whole
date pasted, dropped or filled in by the browser, such as `,e.jsx(s.code,{children:"2024-03-14"})," or ",e.jsx(s.code,{children:"3/14/2024"}),`, is
converted to the format.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Limit the dates with ",e.jsx(s.code,{children:"minDate"}),", ",e.jsx(s.code,{children:"maxDate"})," and ",e.jsx(s.code,{children:"excludeDates"})]}),`, and explain the limits in
hint text, such as "A weekday in the next 30 days". The calendar disables other days, and a
typed one gives the status `,e.jsx(s.code,{children:"unavailable"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Check the date when the user leaves the field"}),", not while they type. Use ",e.jsx(s.code,{children:"onChange"}),`'s
`,e.jsx(s.code,{children:"details.status"}),` to say what's wrong: "Enter the full date", "Enter a real date", or what's
allowed. Show the message with FormItem's `,e.jsx(s.code,{children:"errorText"}),`. Moving from the input to its own
calendar button isn't leaving the field; the With validation example shows how to skip it.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep the field the width of a date."}),` A short field signals a short answer; wrap it in a
container such as `,e.jsx(s.code,{children:"max-w-xs"}),"."]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Don't submit the form or start another action when a date is entered or picked."})}),`
`]})]}),`
`,e.jsx(n,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(f,{})}),`
`,e.jsxs(n,{id:"accessibility",intro:"What the date input handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(g,{children:[e.jsx(a,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"It's a native text input"}),", so its ",e.jsx(s.code,{children:"<label>"}),", ",e.jsx(s.code,{children:"aria-describedby"})," and ",e.jsx(s.code,{children:"aria-invalid"}),` from a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-formitem--docs",children:"FormItem"})," work as on any text field."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The browser's form validation checks the date."})," ",e.jsx(s.code,{children:"required"}),` blocks an empty field, and a
part-typed, impossible or unavailable date is blocked too, with a short message such as
"Enter a real date." A form with `,e.jsx(s.code,{children:"noValidate"})," skips this, so check ",e.jsx(s.code,{children:"details.status"})," yourself."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The mask adds no placeholder characters"}),`, such as underscores, which screen readers
would read out. It does add the zeros and separators it fills in, so a screen reader may echo
`,e.jsx(s.code,{children:"03/"})," where the user typed ",e.jsx(s.code,{children:"3"}),". ",e.jsx(s.code,{children:'inputMode="numeric"'})," brings up a number keypad on phones, and ",e.jsx(s.code,{children:"maxLength"}),`
stops typing at a full date.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The calendar button is a separate tab stop"}),` after the input, so keyboard users can type
and never open it. Its name is the field's label followed by what it does: "Appointment date
Choose date", or "Appointment date Change date, March 14, 2024" once a date is set, so several
date inputs on a page can be told apart.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:'The calendar opens as a dialog named "Choose date"'}),`, with focus on the selected day, or
today. The keyboard works as in
`,e.jsx(s.a,{href:"?path=/docs/data-display-datepicker--docs#accessibility-built-in",children:"DatePicker"}),`. Picking a day
fills in the input, closes the calendar and returns focus to the button, which then reads the
date. Escape closes it without a change.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When disabled, the input and the button stay focusable"})," and are marked ",e.jsx(s.code,{children:"aria-disabled"}),`, so
screen reader users can still find them. Typing, pasting and the calendar are blocked.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"})," the input's border is 6.7:1 against white, as on ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Input"}),`,
and the calendar matches DatePicker's.`]}),`
`]})}),e.jsx(a,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Give it a visible label"}),", with a FormItem or a ",e.jsx(s.code,{children:"<label for>"})," pointing at its ",e.jsx(s.code,{children:"id"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show the format in hint text."}),` The mask doesn't tell screen reader users the order, and a
placeholder isn't a substitute.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Write errors that say how to fix the date"}),", using ",e.jsx(s.code,{children:"details.status"}),`, and show them with
FormItem's `,e.jsx(s.code,{children:"errorText"}),", which sets ",e.jsx(s.code,{children:"aria-invalid"})," and links the message to the input."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Explain unavailable dates in hint text."})," The calendar disables them without saying why."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Set ",e.jsx(s.code,{children:"autoComplete"})," when the browser can fill the date in"]}),", such as ",e.jsx(s.code,{children:"bday"}),` for a date of
birth. It's `,e.jsx(s.code,{children:"off"})," by default, so the browser doesn't offer unrelated dates."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/date-picker/accessibility-tests/",rel:"nofollow",children:"USWDS date picker accessibility tests"}),`
on your own form, including a screen reader pass.`]}),`
`]})})]}),e.jsx(y,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+DateInput",rel:"nofollow",children:"all open accessibility issues for DateInput"}),"."]})})]}),`
`,e.jsx(n,{id:"api-reference",intro:"The props declared in Vero's types. Other input attributes, such as onBlur and autoComplete, aren't listed.",title:"API reference",children:e.jsx(b,{of:w})})]})}function ce(t={}){const{wrapper:s}={...c(),...t.components};return s?e.jsx(s,{...t,children:e.jsx(o,{...t})}):o(t)}export{ce as default};

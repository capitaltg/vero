import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as x}from"./index-DL7Mpk60.js";import{M as m,D as j,C as u,a as y}from"./index-CqvQenWv.js";import{D as g,a as t,b,c as d,d as f,e as w,f as k,g as o,j as v,h as D,A as S}from"./DocsLayout-D8jOQz_Z.js";import{F as l}from"./FormItem-vjKPAYQj.js";import{D as a}from"./DatePicker-BD_MSnXw.js";import{D as h,P as c}from"./DatePicker.stories-B4rQsH6E.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-w4mO84yT.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./Label-CFw1f6S6.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./Calendar-CKOGHpd9.js";import"./constants-jTWlLmnl.js";import"./index-CBgW3S2s.js";import"./chevron-right-Dw3Smd9x.js";import"./Button-CuNIfHb9.js";import"./useAriaDisabled-BVkOu7OW.js";import"./format-BCCcfMdQ.js";import"./Popover-DCIXAHzR.js";import"./index-CKgN0I7c.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-hTbK6lay.js";import"./index-CE4V37Zw.js";import"./useComposedTriggerLabel-Di10EQ3a.js";import"./FormValueInput-BLS2-jIx.js";import"./storybook-Bgs9PuzA.js";import"./A11yDebugHarness-CvY3sIf7.js";import"./subDays-B8KWNmSQ.js";const i=new Date(2024,2,14),r=()=>{},T=[{when:"In a FormItem, with a date picked",name:"Start date March 14, 2024",example:e.jsx(l,{label:"Start date",children:e.jsx(a,{id:"start",value:i,onChange:r})})},{when:"In a FormItem, with no date picked",name:"Start date Pick a date",example:e.jsx(l,{label:"Start date",children:e.jsx(a,{id:"start",onChange:r})})},{when:"With an aria-label and no visible label",name:"Start date March 14, 2024",example:e.jsx(a,{"aria-label":"Start date",value:i,onChange:r})},{when:"With no label (avoid)",name:"March 14, 2024",example:e.jsx(a,{value:i,onChange:r})}];function p(n){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...x(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(m,{of:h}),`
`,e.jsx(s.h1,{id:"datepicker",children:"DatePicker"}),`
`,e.jsx(j,{of:h}),`
`,e.jsx(g,{}),`
`,e.jsxs(t,{id:"try-it",intro:"Change the values below to see how the date picker responds.",title:"Try it",children:[e.jsx(u,{of:c}),e.jsx(y,{of:c})]}),`
`,e.jsxs(t,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a date picker, and when a text field works better. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/date-picker/",children:"USWDS date picker guidance"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(b,{children:[e.jsx(d,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To schedule or record an event"}),", such as an appointment, where seeing a calendar helps."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When the day of the week matters"}),", such as picking a weekday for a delivery."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"For dates close to today."}),` The calendar opens on the selected date, or on today's date, so
nearby dates take a few key presses or clicks.`]}),`
`,e.jsxs(s.li,{children:[`For a start and an end date, use a
`,e.jsx(s.a,{href:"?path=/docs/data-display-daterangepicker--docs",children:"DateRangePicker"}),"."]}),`
`]})}),e.jsx(d,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Dates users know or can look up"}),`, such as a date of birth or a passport's issue date: use text
fields, such as separate month, day and year `,e.jsx(s.a,{href:"?path=/docs/inputs-forms-input--docs",children:"Inputs"}),`.
Paging back decades in a calendar is slow.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The day of the week doesn't matter:"})," text fields are usually quicker."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Users need to type the date:"})," use a ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-dateinput--docs",children:"DateInput"}),`,
a text field with a calendar button. Vero's date picker is pick-only, and USWDS recommends
always letting users type a date, because some people find that faster or easier.`]}),`
`]})})]}),e.jsx(f,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say what the date is for in a visible label"}),`, such as "Appointment date". See
`,e.jsx(s.a,{href:"#accessibility-your-responsibility",children:"Your responsibility"})," for how to link it."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use the placeholder as an instruction, not as the label."}),` It's replaced by the date once one
is picked.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Limit the choices with ",e.jsx(s.code,{children:"minDate"}),", ",e.jsx(s.code,{children:"maxDate"})," and ",e.jsx(s.code,{children:"excludeDates"})]}),` rather than rejecting a date
after it's picked. Unavailable days are disabled in the calendar.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Explain the limits in hint text"}),`, such as "Weekdays in the next 30 days". The calendar doesn't
say why a day is unavailable.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Set ",e.jsx(s.code,{children:"minDate"})," and ",e.jsx(s.code,{children:"maxDate"})," for dates far from today."]}),` They also set the years in the
calendar's year list. Without them, the list covers this year and the 23 before it, so a future
year can only be reached month by month.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't submit the form or start another action when a date is picked."}),` Users may pick the
wrong day, and screen reader users can lose their place.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Disable the picker only when no date can be chosen"}),", and say how to make it available."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Keep the month name when you change ",e.jsx(s.code,{children:"displayFormat"}),"."]}),` By default the picked date is shown as
"March 14, 2024", which can't be misread as day-month or month-day. An all-number format such as
"03/04/2024" can be, unless your users all read dates the same way.`]}),`
`]})]}),`
`,e.jsx(t,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(w,{})}),`
`,e.jsxs(t,{id:"accessibility",intro:"What the date picker handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(k,{children:[e.jsx(o,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The trigger is a button"})," with ",e.jsx(s.code,{children:'aria-haspopup="dialog"'})," and ",e.jsx(s.code,{children:"aria-expanded"}),`. Its name is its
label and then the picked date, such as "Start date March 14, 2024", or the placeholder when no
date is picked. Without a label, it's the date or the placeholder alone.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:'The calendar opens as a dialog named "Choose date"'}),`, and focus moves into it, to the selected
day, or to today when no date is picked. Focus stays in the calendar until it closes.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keyboard in the calendar"}),`, as in the
`,e.jsx(s.a,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/",rel:"nofollow",children:"WAI-ARIA date picker example"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"Left and Right arrows move by day, Up and Down by week."}),`
`,e.jsx(s.li,{children:"Home and End move to the start and end of the week."}),`
`,e.jsx(s.li,{children:"Page Up and Page Down move by month; with Shift, by year."}),`
`,e.jsx(s.li,{children:"Enter or Space picks the focused day, closes the calendar and returns focus to the trigger."}),`
`,e.jsx(s.li,{children:"Escape closes the calendar and returns focus to the trigger."}),`
`,e.jsx(s.li,{children:`Tab moves between the previous and next month buttons, the month and year buttons, and the
days.`}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The calendar is a grid"})," (",e.jsx(s.code,{children:'role="grid"'}),`) named by its month and year. Each day is a button
named with its full date, such as "Thursday, March 14th, 2024". The selected day adds
"selected" and is marked `,e.jsx(s.code,{children:"aria-selected"}),`; today's date starts with "Today".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Unavailable days are disabled"}),", and the arrow keys skip them."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When disabled, the trigger stays focusable"})," and is marked ",e.jsx(s.code,{children:"aria-disabled"}),`, so screen reader
users can still find it. Clicks, Enter and Space don't open the calendar.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.code,{children:"required"})," blocks the form until a date is picked"]}),", unless the form has ",e.jsx(s.code,{children:"noValidate"}),`. The
browser shows its message at the trigger and moves focus to it.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["It passes your ",e.jsx(s.code,{children:"aria-describedby"})," to the trigger, and reads your ",e.jsx(s.code,{children:"aria-labelledby"}),` or
`,e.jsx(s.code,{children:"aria-label"})," before the date."]})," In a ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-formitem--docs",children:"FormItem"}),`, the
hint and error are added to your own `,e.jsx(s.code,{children:"aria-describedby"}),", and an error sets ",e.jsx(s.code,{children:"aria-invalid"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"}),` the trigger's border is 6.7:1 against white and the placeholder text 5.3:1. The
selected day's fill and the focus ring on days are 6.7:1. Days from the next and previous months
are 4.5:1.`]}),`
`]})}),e.jsx(o,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Always give it a visible label"}),", with ",e.jsx(s.code,{children:"FormItem"})," or a ",e.jsx(s.code,{children:"<label htmlFor>"}),", and an ",e.jsx(s.code,{children:"id"}),` on the
date picker. If you pass `,e.jsx(s.code,{children:'aria-labelledby="start-label start"'}),`, as this page advised before,
you can remove it. It still works, and the date is read once.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Show that a date is required in the label"}),", such as with FormItem's ",e.jsx(s.code,{children:"isRequired"}),`. The
trigger is a button, which can't be marked `,e.jsx(s.code,{children:"aria-required"}),"."]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Show your own error messages."})," Set ",e.jsx(s.code,{children:"noValidate"}),` on the form, check for a date on submit and
show the message with FormItem's `,e.jsx(s.code,{children:"errorText"}),`, as in the With validation example. It stays on
the page and is linked to the trigger, where the browser's message disappears after a moment
and isn't announced the same way everywhere. Without `,e.jsx(s.code,{children:"noValidate"}),", ",e.jsx(s.code,{children:"required"}),` blocks the form
with the browser's message instead, and your submit handler doesn't run.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Explain unavailable dates in hint text."})," Disabled days are skipped and not explained."]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Expect the month and year buttons to be hard to reach by voice."}),` For now, their names are
"Select calendar month" and "Select calendar year", not the month and year they show
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/223",rel:"nofollow",children:"#223"}),`). The previous and next month buttons and
the arrow keys still work.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Show the picked date outside the calendar where users rely on Windows High Contrast mode."}),`
For now, the selected day isn't visible in the calendar in that mode
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/222",rel:"nofollow",children:"#222"}),"). The trigger still shows the date as text."]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Offer typed entry where users need it."}),` The picker has no text field. Some users, including
some screen reader and voice users, find typing a date easier: use a
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-dateinput--docs",children:"DateInput"})," instead."]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/date-picker/accessibility-tests/",rel:"nofollow",children:"USWDS date picker accessibility tests"}),`
on your own form, including a screen reader pass. They're written for USWDS's typed-entry
picker, so skip the steps for the text field.`]}),`
`]}),`
`]})}),e.jsx(v,{rows:T})]}),e.jsx(D,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+%28in%3Atitle+DatePicker+OR+in%3Atitle+DateRangePicker%29",rel:"nofollow",children:"all open accessibility issues for DatePicker and DateRangePicker"}),"."]})})]}),`
`,e.jsx(t,{id:"api-reference",intro:"The props declared in Vero's types. Other button attributes aren't listed.",title:"API reference",children:e.jsx(S,{of:a})})]})}function ye(n={}){const{wrapper:s}={...x(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(p,{...n})}):p(n)}export{ye as default};

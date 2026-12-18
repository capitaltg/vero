import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as x}from"./index-DL7Mpk60.js";import{M as m,D as g,C as j,a as u}from"./index-CqvQenWv.js";import{D as b,a,b as w,c as d,d as y,e as f,f as k,g as l,j as D,h as v,A as T}from"./DocsLayout-D8jOQz_Z.js";import{F as o}from"./FormItem-vjKPAYQj.js";import{D as n}from"./DateRangePicker-BkEbfmz4.js";import{D as h,P as c}from"./DateRangePicker.stories-DxUi4-_t.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-w4mO84yT.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./Label-CFw1f6S6.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./useComposedTriggerLabel-Di10EQ3a.js";import"./Calendar-CKOGHpd9.js";import"./constants-jTWlLmnl.js";import"./index-CBgW3S2s.js";import"./chevron-right-Dw3Smd9x.js";import"./Button-CuNIfHb9.js";import"./useAriaDisabled-BVkOu7OW.js";import"./format-BCCcfMdQ.js";import"./FormValueInput-BLS2-jIx.js";import"./index-CKgN0I7c.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./Popover-DCIXAHzR.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-hTbK6lay.js";import"./index-CE4V37Zw.js";import"./storybook-Bgs9PuzA.js";import"./A11yDebugHarness-CvY3sIf7.js";import"./subDays-B8KWNmSQ.js";const r={from:new Date(2024,2,14),to:new Date(2024,2,21)},i=()=>{},C=[{when:"In a FormItem, with a range picked",name:"Trip dates March 14, 2024 – March 21, 2024",example:e.jsx(o,{label:"Trip dates",children:e.jsx(n,{id:"trip",value:r,onChange:i})})},{when:"In a FormItem, with only a start date picked",name:"Trip dates March 14, 2024",example:e.jsx(o,{label:"Trip dates",children:e.jsx(n,{id:"trip",value:{from:r.from},onChange:i})})},{when:"In a FormItem, with no dates picked",name:"Trip dates Pick start date",example:e.jsx(o,{label:"Trip dates",children:e.jsx(n,{id:"trip",value:{},onChange:i})})},{when:"With an aria-label and no visible label",name:"Trip dates March 14, 2024 – March 21, 2024",example:e.jsx(n,{"aria-label":"Trip dates",value:r,onChange:i})},{when:"With no label (avoid)",name:"March 14, 2024 – March 21, 2024",example:e.jsx(n,{value:r,onChange:i})}];function p(t){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...x(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(m,{of:h}),`
`,e.jsx(s.h1,{id:"daterangepicker",children:"DateRangePicker"}),`
`,e.jsx(g,{of:h}),`
`,e.jsx(b,{}),`
`,e.jsxs(a,{id:"try-it",intro:"Change the values below to see how the date range picker responds.",title:"Try it",children:[e.jsx(j,{of:c}),e.jsx(u,{of:c})]}),`
`,e.jsxs(a,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a date range picker and how to make the two steps clear. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/date-range-picker/",children:"USWDS date range picker guidance"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(w,{children:[e.jsx(d,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To pick a start and an end date"}),`, such as a trip, a leave request or a reporting period,
where seeing two months side by side helps.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.a,{href:"?path=/docs/data-display-datepicker--docs",children:"DatePicker"}),` has the full guidance for date pickers.
It applies here too.`]}),`
`]})}),e.jsx(d,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A single date:"})," use a ",e.jsx(s.a,{href:"?path=/docs/data-display-datepicker--docs",children:"DatePicker"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The day of the week doesn't matter, or users need to type the dates:"}),` use two sets of text
fields, one for the start and one for the end. The picker has no text field to type into.`]}),`
`]})})]}),e.jsx(y,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say that two dates are needed."}),` The first click sets the start and the second the end, but
the trigger only shows `,e.jsx(s.code,{children:"placeholder.from"}),`, so nothing prompts for the end date
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/226",rel:"nofollow",children:"#226"}),`). Use hint text such as "Pick a check-in
date, then a check-out date".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Know how a new click changes the range."}),` Clicking a day before the start, or any day after a
complete range, starts a new range. Clicking the start again clears it.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Explain excluded dates."})," A range can't span a day in ",e.jsx(s.code,{children:"excludeDates"}),`: picking an end date
across one starts a new range from that day instead. Say so in hint text, such as "Your stay
can't include a weekend".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The calendar closes once both dates are picked"}),`, as DatePicker's does after one, and the
trigger shows the range. Until then it stays open: after the first click, and when a click
starts a new range or clears it. Escape, or clicking outside, also closes it.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Keep the month name when you change ",e.jsx(s.code,{children:"displayFormat"}),"."]}),` By default each end is shown as
"March 14, 2024", which can't be misread as day-month or month-day. An all-number format such as
"03/04/2024" can be, unless your users all read dates the same way.`]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"Don't submit the form or start another action when the range is complete."})}),`
`]})]}),`
`,e.jsx(a,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(f,{})}),`
`,e.jsxs(a,{id:"accessibility",intro:"What the date range picker handles for you and what you need to add. The calendar works as in DatePicker; the differences are below.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(k,{children:[e.jsx(l,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The trigger is a button"})," with ",e.jsx(s.code,{children:'aria-haspopup="dialog"'})," and ",e.jsx(s.code,{children:"aria-expanded"}),`. Its name is its
label and then the picked dates, such as "Trip dates March 14, 2024 – March 21, 2024", or the
placeholder when no date is picked. Without a label, it's the dates or the placeholder alone.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:'The calendar opens as a dialog named "Choose date range"'}),`, and focus moves into it, to the
start date, or to today when no range is picked. Focus stays in the calendar until it closes.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keyboard in the calendar"}),` is the same as in
`,e.jsx(s.a,{href:"?path=/docs/data-display-datepicker--docs#accessibility-built-in",children:"DatePicker"}),`: arrows, Home and
End, and Page Up and Page Down move between days, across both months. Enter or Space picks the
focused day. Picking the end date closes the calendar and returns focus to the trigger, so
screen readers announce the new range. Escape closes it and returns focus to the trigger.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Each month is a grid"})," (",e.jsx(s.code,{children:'role="grid"'}),`) named by its month and year. Each day is a button named
with its full date, and every day in the range is marked `,e.jsx(s.code,{children:"aria-selected"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Unavailable days are disabled"}),", and the arrow keys skip them."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When disabled, the trigger stays focusable"})," and is marked ",e.jsx(s.code,{children:"aria-disabled"}),`. Clicks, Enter and
Space don't open the calendar.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.code,{children:"required"})," blocks the form until both dates are picked"]}),", unless the form has ",e.jsx(s.code,{children:"noValidate"}),`.
The browser shows its message at the trigger, "Choose an end date." when only the start is
picked, and moves focus to it.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["It passes your ",e.jsx(s.code,{children:"aria-describedby"})," to the trigger, and reads your ",e.jsx(s.code,{children:"aria-labelledby"}),` or
`,e.jsx(s.code,{children:"aria-label"})," before the dates"]}),", as DatePicker does."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"}),` the trigger's border is 6.7:1 against white and the placeholder text 5.3:1. The
start and end days' fill and the focus ring on days are 6.7:1. Days between them have dark blue
text, 5.1:1 on their light blue fill; that fill is only 1.23:1 against white
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/125",rel:"nofollow",children:"#125"}),")."]}),`
`]})}),e.jsx(l,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Always give it a visible label"}),", with ",e.jsx(s.code,{children:"FormItem"})," or a ",e.jsx(s.code,{children:"<label htmlFor>"}),", and an ",e.jsx(s.code,{children:"id"}),` on the
date range picker. If you pass `,e.jsx(s.code,{children:"aria-labelledby"}),` with the label's id and the trigger's own id,
as this page advised before, you can remove it. It still works, and the dates are read once.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Tell users to pick two dates"}),`, in the label or hint text. The trigger doesn't prompt for the
end date (`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/226",rel:"nofollow",children:"#226"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show that a range is required in the label"}),", such as with FormItem's ",e.jsx(s.code,{children:"isRequired"}),`. The
trigger is a button, which can't be marked `,e.jsx(s.code,{children:"aria-required"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show your own error messages."})," Set ",e.jsx(s.code,{children:"noValidate"}),` on the form, check both dates on submit and
show the message with FormItem's `,e.jsx(s.code,{children:"errorText"}),`, as in the With validation example. Say
which date is missing. Without `,e.jsx(s.code,{children:"noValidate"}),", ",e.jsx(s.code,{children:"required"}),` blocks the form with the browser's
message instead. Without `,e.jsx(s.code,{children:"required"}),", a range with only a start date submits as one date."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Explain unavailable and excluded dates in hint text."}),` Disabled days are skipped and not
explained, and a range that would include an excluded day silently restarts.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Expect the month and year buttons to be hard to reach by voice"}),`
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/223",rel:"nofollow",children:"#223"}),`). The previous and next month buttons and
the arrow keys still work.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Show the picked range outside the calendar where users rely on Windows High Contrast mode."}),`
For now, the range isn't visible in the calendar in that mode
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/222",rel:"nofollow",children:"#222"}),`). The trigger still shows the dates as
text.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/date-range-picker/accessibility-tests/",rel:"nofollow",children:"USWDS date range picker accessibility tests"}),`
on your own form, including a screen reader pass. Skip the steps for the text fields.`]}),`
`]})}),e.jsx(D,{rows:C})]}),e.jsx(v,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+%28in%3Atitle+DatePicker+OR+in%3Atitle+DateRangePicker%29",rel:"nofollow",children:"all open accessibility issues for DatePicker and DateRangePicker"}),"."]})})]}),`
`,e.jsx(a,{id:"api-reference",intro:"The props declared in Vero's types. Other button attributes aren't listed.",title:"API reference",children:e.jsx(T,{of:n})})]})}function ue(t={}){const{wrapper:s}={...x(),...t.components};return s?e.jsx(s,{...t,children:e.jsx(p,{...t})}):p(t)}export{ue as default};

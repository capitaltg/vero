import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as c}from"./index-DL7Mpk60.js";import{M as d,D as h,C as p,a as g}from"./index-CvnCaxNV.js";import{D as x,a as i,b as j,c as o,d as u,e as m,f,g as t,h as w,i as b}from"./DocsLayout-Cp9-mqMz.js";import{D as y,a as D,b as v,c as A,d as C}from"./DialogTitle-BS0W-UW4.js";import{D as r,P as l}from"./Dialog.stories-BVMvX7rq.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-iUUNQPvq.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./focus-Bxe2iYsI.js";import"./styles-DnVuGKPq.js";import"./index-CKgN0I7c.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./index-Dv9bFiIu.js";import"./index-hTbK6lay.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-CE4V37Zw.js";import"./Button-CuNIfHb9.js";import"./useAriaDisabled-BVkOu7OW.js";import"./constants-jTWlLmnl.js";import"./index-CBgW3S2s.js";import"./Combobox-246uopMK.js";import"./CommandItem-C3ouA8LQ.js";import"./CommandGroup-B87sUfF1.js";import"./CommandList-RSLSIx7z.js";import"./filter-BmsFAAzm.js";import"./Popover-DCIXAHzR.js";import"./useComposedTriggerLabel-Di10EQ3a.js";import"./chevrons-up-down-CPJXHd7n.js";function a(n){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...c(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:r}),`
`,e.jsx(s.h1,{id:"dialog",children:"Dialog"}),`
`,e.jsx(h,{of:r}),`
`,e.jsx(x,{}),`
`,e.jsxs(i,{id:"try-it",intro:"Change the values below to see how the dialog responds.",title:"Try it",children:[e.jsx(p,{of:l}),e.jsx(g,{of:l})]}),`
`,e.jsxs(i,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a dialog and how to keep it focused. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/modal/",children:"USWDS modal guidance"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(j,{children:[e.jsx(o,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To confirm a decision that needs full attention"}),`, usually one that can't be undone, such as
"Delete this account?". Offer a clear choice, such as Cancel and Delete account.`]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"To ask a question the user must answer before going on."})}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To show optional information without leaving a task"}),`, such as a privacy policy during sign-up.
Closing it is usually the only action.`]}),`
`]})}),e.jsx(o,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Look for something less disruptive first."}),` A dialog blocks the page, so treat it as a last
resort.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A process with several steps:"})," use its own page."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"An error, warning or success message:"}),` show it next to the field it's about, or in an
`,e.jsx(s.a,{href:"?path=/docs/overlays-feedback-alert--docs",children:"Alert"})," at the top of the page."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A few controls or details tied to one button"}),`, where the rest of the page doesn't need to be
blocked: use a `,e.jsx(s.a,{href:"?path=/docs/overlays-feedback-popover--docs",children:"Popover"}),"."]}),`
`]})})]}),e.jsx(u,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Open a dialog only when the user asks for it."}),` Exceptions are warnings such as a session about
to expire.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Make the title say what's being decided"}),`, and label buttons with what they do: "Delete
account", not "Yes".`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Put a Cancel button in a ",e.jsx(s.code,{children:"DialogClose"})]}),`, so it closes the dialog. A plain button in the footer
doesn't.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep it short."})," If the content needs scrolling, move it to its own page."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep the page stable."})," Closing the dialog shouldn't reload or change the page behind it."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep interactions simple."})," A few buttons or fields are fine; a long form isn't."]}),`
`]})]}),`
`,e.jsx(i,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(m,{})}),`
`,e.jsxs(i,{id:"accessibility",intro:"What the dialog handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(f,{children:[e.jsxs(t,{kind:"built-in",children:[e.jsxs(s.p,{children:["It follows the ",e.jsx(s.a,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",rel:"nofollow",children:"WAI-ARIA modal dialog pattern"}),"."]}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"It's a dialog to assistive technology"})," (",e.jsx(s.code,{children:'role="dialog"'}),"), named by its ",e.jsx(s.code,{children:"DialogTitle"}),` through
`,e.jsx(s.code,{children:"aria-labelledby"}),". Its ",e.jsx(s.code,{children:"DialogDescription"})," is linked with ",e.jsx(s.code,{children:"aria-describedby"}),`, together with any
`,e.jsx(s.code,{children:"aria-describedby"})," you pass."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The trigger says it opens a dialog"}),", with ",e.jsx(s.code,{children:'aria-haspopup="dialog"'})," and ",e.jsx(s.code,{children:"aria-expanded"}),`, and
`,e.jsx(s.code,{children:"aria-controls"})," while it's open."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus moves to the close (X) button when it opens."}),` It's the first control in the dialog, so
screen readers start at the top and read the title and content in order, and Tab moves on into
the content. A dialog taller than the screen opens at its top.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus stays inside."}),` Tab and Shift+Tab cycle through the dialog's controls, and the rest of the
page is hidden from screen readers (`,e.jsx(s.code,{children:"aria-hidden"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Escape and the close button always close it."}),` A click outside, such as on the backdrop,
closes it too, except for an alert dialog or one with `,e.jsx(s.code,{children:"closeOnOutsideClick={false}"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"It fits the screen."}),` A dialog taller than the window, such as on a phone in landscape or when
users zoom in, is capped at the window's height less 1rem on each side and scrolls (WCAG 1.4.10
Reflow).`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus returns to the trigger"})," when it closes, however it closes."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:'The close button is a native button named "Close"'}),`, with a focus ring. Its icon is 6.6:1
against the dialog's background.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"In forced colors"}),` (Windows High Contrast), the dialog's border and the close button's focus
outline stay visible.`]}),`
`]})]}),e.jsx(t,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsxs(s.strong,{children:["Always include a ",e.jsx(s.code,{children:"DialogTitle"}),"."]}),` Without one the dialog has no name, and nothing warns you. If
it can't have a visible title, pass an `,e.jsx(s.code,{children:"aria-label"})," to ",e.jsx(s.code,{children:"DialogContent"}),"."]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsxs(s.strong,{children:["Keep ",e.jsx(s.code,{children:"DialogDescription"})," short."]}),` Screen readers read it when the dialog opens; put longer
content in the body.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Put the safe choice first in a confirmation"}),`, such as Cancel before Delete, so Tab reaches it
before the destructive one.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"To start a form at its first field"}),", move focus there with ",e.jsx(s.code,{children:"onOpenAutoFocus"}),`. Users then skip
the close button, but screen readers start partway down, so do this only when the title and
description say enough:`]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-tsx",children:`<DialogContent
  onOpenAutoFocus={event => {
    event.preventDefault();
    nameRef.current?.focus();
  }}
>
`})}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsxs(s.strong,{children:["Pass ",e.jsx(s.code,{children:'role="alertdialog"'})," to ",e.jsx(s.code,{children:"DialogContent"})]}),` for a confirmation that interrupts the user and
needs an answer, such as "Discard your changes?". A click outside doesn't close an alert dialog,
so users can't dismiss it without meaning to.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Let a click outside close the dialog only when closing loses nothing"}),`, such as an
informational dialog. For a form or anything else the user has typed into, pass
`,e.jsx(s.code,{children:"closeOnOutsideClick={false}"}),`: a stray click, which is more likely with a tremor, a screen
magnifier or a phone's narrow backdrop, would otherwise throw their work away.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Keep Escape and the close button working."})," You can stop Escape with ",e.jsx(s.code,{children:"onEscapeKeyDown"}),`, but
users expect it to close the dialog.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Send focus somewhere sensible if the trigger is gone"}),` when the dialog closes, such as after
deleting the row that opened it. Use `,e.jsx(s.code,{children:"onCloseAutoFocus"})," to move it."]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Keep the content short where you can."}),` A long dialog scrolls, and its title, close button
and footer buttons scroll with it, so users may have to scroll to find them.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsxs(s.strong,{children:["Keep ",e.jsx(s.code,{children:"modal"})," at its default (",e.jsx(s.code,{children:"true"}),")."]}),` A non-modal dialog doesn't hide the rest of the page
from screen readers.`]}),`
`]}),`
`,e.jsxs(s.li,{children:[`
`,e.jsxs(s.p,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/modal/accessibility-tests/",rel:"nofollow",children:"USWDS modal accessibility tests"}),`
on your own dialog, including a screen reader pass.`]}),`
`]}),`
`]})})]}),e.jsx(w,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+Dialog",rel:"nofollow",children:"all open accessibility issues for Dialog"}),"."]})})]}),`
`,e.jsx(i,{id:"api-reference",intro:e.jsxs(e.Fragment,{children:["Each part's props, as declared in Vero's types. Props inherited from standard HTML attributes or Radix aren't listed; see the"," ",e.jsx(s.a,{href:"https://www.radix-ui.com/primitives/docs/components/dialog#api-reference",children:"Radix Dialog API reference"})," ","for those. ",e.jsx(s.code,{children:"DialogHeader"}),", ",e.jsx(s.code,{children:"DialogFooter"}),", ",e.jsx(s.code,{children:"DialogTitle"})," and"," ",e.jsx(s.code,{children:"DialogDescription"})," take only standard HTML attributes, so they have no entry."," ",e.jsx(s.code,{children:"DialogPortal"})," is Radix's ",e.jsx(s.code,{children:"Dialog.Portal"})," as is, and"," ",e.jsx(s.code,{children:"DialogContent"})," already renders it."]}),title:"API reference",children:e.jsx(b,{components:[y,D,v,A,C]})})]})}function je(n={}){const{wrapper:s}={...c(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(a,{...n})}):a(n)}export{je as default};

import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as c}from"./index-DL7Mpk60.js";import{M as d,D as h,C as p,a as x}from"./index-B63_tuo6.js";import{D as j,a as n,b as g,c as i,d as m,e as u,f,g as r,h as y,i as w}from"./DocsLayout-B6WmvgGv.js";import{P as t,a as b,b as v}from"./Popover-B8bE1SQc.js";import{P as C,a as l}from"./Popover.stories-WOAl_7rQ.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-b-_6_BAu.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./index-FidpTGXB.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-hTbK6lay.js";import"./index-CE4V37Zw.js";import"./Button-CuNIfHb9.js";import"./useAriaDisabled-BVkOu7OW.js";import"./constants-jTWlLmnl.js";import"./index-CBgW3S2s.js";import"./DialogTitle-CMuAaxm5.js";import"./focus-Bxe2iYsI.js";import"./index-Dv9bFiIu.js";import"./FormItem-vjKPAYQj.js";import"./Label-CFw1f6S6.js";import"./Input-BjeEkKn3.js";import"./chevron-down-CLkoBCE4.js";function a(o){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...c(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:C}),`
`,e.jsx(s.h1,{id:"popover",children:"Popover"}),`
`,e.jsx(h,{of:t}),`
`,e.jsx(j,{}),`
`,e.jsxs(n,{id:"try-it",intro:"Change the values below to see how the popover responds.",title:"Try it",children:[e.jsx(p,{of:l}),e.jsx(x,{of:l})]}),`
`,e.jsxs(n,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use a popover instead of a dialog or a tooltip. USWDS has no popover component, so this guidance is Vero's own. The popover's panel is a non-modal dialog; see the"," ",e.jsx(s.a,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",children:"WAI-ARIA dialog pattern"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(g,{children:[e.jsx(i,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"For a few controls or details tied to one button"}),`, such as a small settings form, a color
picker or extra detail about an item, where the user stays on the page and carries on after.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"When the content needs to be clicked or typed into."}),` A popover stays open until it's
dismissed, and focus moves into it.`]}),`
`]})}),e.jsx(i,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A decision the user must make before going on"}),`, or anything that should block the page: use
a `,e.jsx(s.a,{href:"?path=/docs/overlays-feedback-dialog--docs",children:"Dialog"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A short label or hint shown on hover or focus"}),`, with nothing to click: use a
`,e.jsx(s.a,{href:"?path=/docs/overlays-feedback-tooltip--docs",children:"Tooltip"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"A list of actions:"}),` use a
`,e.jsx(s.a,{href:"?path=/docs/actions-navigation-dropdownbutton--docs",children:"DropdownButton"}),`, which is a menu with
arrow-key navigation.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Choosing from a list of options:"})," use a ",e.jsx(s.a,{href:"?path=/docs/inputs-forms-select--docs",children:"Select"}),`,
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-combobox--docs",children:"Combobox"}),` or
`,e.jsx(s.a,{href:"?path=/docs/inputs-forms-multiselect--docs",children:"MultiSelect"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Content users need to complete the task:"})," put it on the page, where it's always visible."]}),`
`]})})]}),e.jsx(m,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Make the trigger say what it opens"}),`, such as "Color: Blue" or "Filter", so users know what to
expect.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep the content small."})," If it needs a long form or scrolling, use a Dialog or a page."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Close it when the job is done"}),", such as after picking a color, by controlling ",e.jsx(s.code,{children:"open"}),` with
`,e.jsx(s.code,{children:"onOpenChange"}),". Users can also close it with Escape or a click outside."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Place it with ",e.jsx(s.code,{children:"side"})," and ",e.jsx(s.code,{children:"align"})]})," so it doesn't cover what users need to see while using it."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Set stacking with ",e.jsx(s.code,{children:"zIndex"}),", not ",e.jsx(s.code,{children:"style"}),"."]})," For now, passing ",e.jsx(s.code,{children:"style"}),` drops the z-index
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/230",rel:"nofollow",children:"#230"}),")."]}),`
`]})]}),`
`,e.jsx(n,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(u,{})}),`
`,e.jsxs(n,{id:"accessibility",intro:"What the popover handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(f,{children:[e.jsx(r,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The trigger says it opens a dialog"}),", with ",e.jsx(s.code,{children:'aria-haspopup="dialog"'})," and ",e.jsx(s.code,{children:"aria-expanded"}),`, and
`,e.jsx(s.code,{children:"aria-controls"})," while it's open."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The panel is a dialog to assistive technology"})," (",e.jsx(s.code,{children:'role="dialog"'}),`), but it has no name until you
give it one (see `,e.jsx(s.a,{href:"#accessibility-your-responsibility",children:"Your responsibility"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Focus moves in when it opens"}),`, to the first field, button or link, or to the panel itself when
it has none.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Tab and Shift+Tab cycle inside the popover"}),`, even when it isn't modal. Escape is the keyboard
way out.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Escape closes it and returns focus to the trigger."}),` Inside a Dialog, Escape closes only the
popover.`]}),`
`,e.jsx(s.li,{children:e.jsx(s.strong,{children:"A click outside closes it."})}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"})," the text is 17.2:1 against the panel."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"In forced colors"})," (Windows High Contrast), the panel's border stays visible."]}),`
`]})}),e.jsx(r,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Name the panel."})," Pass ",e.jsx(s.code,{children:"aria-labelledby"}),`, pointing to a heading inside the popover, or an
`,e.jsx(s.code,{children:"aria-label"})," to ",e.jsx(s.code,{children:"PopoverContent"}),", so screen readers say what the dialog is for."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Give the trigger a clear name"}),`, including the current value where there is one, such as
"Color: Blue".`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use it for content, not for menus or option lists."}),` The panel has no menu or listbox roles and
no arrow-key navigation. Use DropdownButton, Select or Combobox for those.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't put the only copy of essential information in a popover."}),` Users have to find the trigger
and open it to see it.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Keep ",e.jsx(s.code,{children:"modal"})," at its default (",e.jsx(s.code,{children:"false"}),")"]}),` unless the rest of the page must be blocked. A modal
popover hides the rest of the page from screen readers; if you need that, consider a Dialog.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page"})," with a keyboard and a screen reader. USWDS has no popover tests to run."]}),`
`]})})]}),e.jsx(y,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+Popover",rel:"nofollow",children:"all open accessibility issues for Popover"}),"."]})})]}),`
`,e.jsx(n,{id:"api-reference",intro:e.jsxs(e.Fragment,{children:["Each part's props, as declared in Vero's types. Props inherited from standard HTML attributes or Radix, such as ",e.jsx(s.code,{children:"onEscapeKeyDown"})," and ",e.jsx(s.code,{children:"collisionPadding"})," on"," ",e.jsx(s.code,{children:"PopoverContent"}),", aren't listed. See the"," ",e.jsx(s.a,{href:"https://www.radix-ui.com/primitives/docs/components/popover#api-reference",children:"Radix Popover API reference"})," ","for those."]}),title:"API reference",children:e.jsx(w,{components:[t,b,v]})})]})}function de(o={}){const{wrapper:s}={...c(),...o.components};return s?e.jsx(s,{...o,children:e.jsx(a,{...o})}):a(o)}export{de as default};

import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as h}from"./index-DL7Mpk60.js";import{M as d,D as c,C as x,a as j}from"./index-BkeyhmAI.js";import{D as g,a as t,b as u,c as r,d as p,e as m,f,g as i,h as y,A as w}from"./DocsLayout-DKqw9UMq.js";import{A as b}from"./Alert-Ce0KNJTj.js";import{A as o,P as a}from"./Alert.stories-cLbeGWhx.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-Dc6QYzj1.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./styles-DnVuGKPq.js";import"./index-CBgW3S2s.js";import"./Button-CuNIfHb9.js";import"./useAriaDisabled-BVkOu7OW.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./constants-jTWlLmnl.js";function l(n){const s={a:"a",code:"code",h1:"h1",li:"li",p:"p",strong:"strong",ul:"ul",...h(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:o}),`
`,e.jsx(s.h1,{id:"alert",children:"Alert"}),`
`,e.jsx(c,{of:o}),`
`,e.jsx(g,{}),`
`,e.jsxs(t,{id:"try-it",intro:"Change the values below to see how the alert responds.",title:"Try it",children:[e.jsx(x,{of:a}),e.jsx(j,{of:a})]}),`
`,e.jsxs(t,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use an alert and how to write one. Adapted from the"," ",e.jsx(s.a,{href:"https://designsystem.digital.gov/components/alert/",children:"USWDS alert guidance"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(u,{children:[e.jsx(r,{kind:"use",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To tell users about the system's status"}),`, such as an error, a warning or an update, whether
or not they need to act on it.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"To confirm a result or ask for a correction"}),`, such as "Your application was submitted" or
"Fix the errors below".`]}),`
`]})}),e.jsx(r,{kind:"avoid",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"An action that destroys the user's work"}),`, such as deleting an account: ask for confirmation
in a `,e.jsx(s.a,{href:"?path=/docs/overlays-feedback-dialog--docs",children:"Dialog"}),", not an alert."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"An error in one field of a long form:"}),` show it next to the field too, not only in an alert
at the top.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Short help for one control:"})," use a ",e.jsx(s.a,{href:"?path=/docs/overlays-feedback-tooltip--docs",children:"Tooltip"}),`
or text next to the control.`]}),`
`]})})]}),e.jsx(p,{id:"usability",children:"Usability guidance"}),e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Pick the variant by what happened:"})," ",e.jsx(s.code,{children:"danger"})," for a failure, ",e.jsx(s.code,{children:"warning"}),` for something that may
need action, `,e.jsx(s.code,{children:"success"})," for a completed action, and ",e.jsx(s.code,{children:"info"})," for anything else."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Keep the heading short"}),", one line at most, and put the details in the message."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say what to do next."})," If users have to act, tell them how, in plain language."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Be polite."})," Don't blame the user for an error."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Use alerts sparingly."}),` Too many get ignored. Show only the ones that matter to what the user
is doing now.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Let users dismiss alerts that aren't essential"}),", with ",e.jsx(s.code,{children:"isClosable"}),`. The alert doesn't hide
itself: remove it in `,e.jsx(s.code,{children:"onClose"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't hide an alert and reveal it later."})," Add it to the page when it applies."]}),`
`]})]}),`
`,e.jsx(t,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(m,{})}),`
`,e.jsxs(t,{id:"accessibility",intro:"What the alert handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(f,{children:[e.jsx(i,{kind:"built-in",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"It's an alert to assistive technology"})," (",e.jsx(s.code,{children:'role="alert"'}),`), so screen readers announce it when
it's added to the page, interrupting what they're reading. With a `,e.jsx(s.code,{children:"heading"}),`, the heading names
the alert through `,e.jsx(s.code,{children:"aria-labelledby"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The heading is a real heading"}),", an ",e.jsx(s.code,{children:"h2"}),` by default, so screen reader users can find it in the
page's headings list.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"The icon is hidden from screen readers"})," (",e.jsx(s.code,{children:"aria-hidden"}),"), so it isn't read as an image."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:'The close button is a native button named "Close".'}),` Tab reaches it, Enter and Space press it,
and it shows a focus ring.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contrast:"}),` the text is at least 15:1 against each variant's background, and the close icon
6.2:1.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"In forced colors"}),` (Windows High Contrast), the text, icon, left border and the close button's
focus outline stay visible.`]}),`
`]})}),e.jsx(i,{kind:"your-responsibility",children:e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Choose the role."})," Every alert has ",e.jsx(s.code,{children:'role="alert"'}),`, which interrupts the user. That's right for
errors and urgent messages that appear after something the user did. For others, pass your own
`,e.jsx(s.code,{children:"role"})," (",e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/162",rel:"nofollow",children:"#162"}),"):",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:'role="status"'})," for a message that shouldn't interrupt, such as a success message;"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:'role="region"'})," with an ",e.jsx(s.code,{children:"aria-label"}),` for a standing notice that's part of the page when it
loads. Screen readers don't reliably announce alerts that are there on page load anyway.`]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Add the alert when it applies"}),", rather than rendering it hidden and showing it later."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Say the type in words."}),` Color and the icon don't reach screen reader users, and the
`,e.jsx(s.code,{children:"warning"})," and ",e.jsx(s.code,{children:"info"}),` icons are only 2:1 against their backgrounds. Start the heading or message
with a word such as "Error" or "Warning".`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["Choose ",e.jsx(s.code,{children:"headingLevel"})]})," to fit the page's heading structure. It defaults to ",e.jsx(s.code,{children:"h2"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Remove a closed alert and move focus."})," The close button only calls ",e.jsx(s.code,{children:"onClose"}),`. Remove the alert
there, and move focus somewhere sensible, such as the control that showed the alert. Otherwise
focus is lost when the button disappears
(`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues/165",rel:"nofollow",children:"#165"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Don't put actions that need an answer in an alert"}),`, such as "Delete account?" with Cancel and
Delete buttons. Use a `,e.jsx(s.a,{href:"?path=/docs/overlays-feedback-dialog--docs",children:"Dialog"}),`, which moves focus
to the question.`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(s.a,{href:"https://designsystem.digital.gov/components/alert/accessibility-tests/",rel:"nofollow",children:"USWDS alert accessibility tests"}),`
on your own page, including a screen reader pass.`]}),`
`]})})]}),e.jsx(y,{children:e.jsxs(s.p,{children:[`For an accessibility review, see
`,e.jsx(s.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+Alert",rel:"nofollow",children:"all open accessibility issues for Alert"}),"."]})})]}),`
`,e.jsx(t,{id:"api-reference",intro:"The props declared in Vero's types. Standard HTML attributes aren't listed.",title:"API reference",children:e.jsx(w,{of:b})})]})}function V(n={}){const{wrapper:s}={...h(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(l,{...n})}):l(n)}export{V as default};

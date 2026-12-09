import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{useMDXComponents as h}from"./index-DL7Mpk60.js";import{M as d,D as l,C as p,a as u}from"./index-B63_tuo6.js";import{D as m,a as t,b as x,c as o,d as j,e as b,f as g,g as i,h as f,i as v}from"./DocsLayout-B6WmvgGv.js";import{N as r,P as a,a as w,b as y,c as k,d as N,e as D,f as A,g as T,h as S,i as C,j as I,k as M}from"./Navbar.stories-C3tO96hU.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-b-_6_BAu.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./utils-DrFeXHBK.js";import"./createLucideIcon-BeEkWZrd.js";import"./x-DEnjg7Le.js";import"./check-C42IfL-F.js";import"./experimental-VNRjj4Pl.js";import"./index-FidpTGXB.js";import"./index-BZ_7vENU.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./index-71yw2hYF.js";import"./index-BnbJOCzs.js";import"./index-eyHDLC5v.js";import"./styles-DnVuGKPq.js";import"./index-CBgW3S2s.js";import"./chevron-down-CLkoBCE4.js";import"./focus-Bxe2iYsI.js";import"./graphic-DRi997Gx.js";import"./constants-DTlHglvA.js";import"./index-tNYL83er.js";import"./index-DgK_8H_2.js";import"./index-BoHuSzbY.js";import"./index-CdK1fS8A.js";import"./index-CE4V37Zw.js";import"./index-uSbeVVF6.js";import"./index-hTbK6lay.js";import"./user-mYAjcJ3w.js";import"./circle-question-mark-DHikYJlp.js";import"./Badge-CI8RaF_F.js";import"./Button-CuNIfHb9.js";import"./useAriaDisabled-BVkOu7OW.js";import"./constants-jTWlLmnl.js";import"./Popover-B8bE1SQc.js";function c(s){const n={a:"a",code:"code",h1:"h1",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...h(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:r}),`
`,e.jsx(n.h1,{id:"navbar",children:"Navbar"}),`
`,e.jsx(l,{of:r}),`
`,e.jsx(m,{}),`
`,e.jsxs(t,{id:"try-it",intro:"Change the values below to see how the navbar responds.",title:"Try it",children:[e.jsx(p,{of:a}),e.jsx(u,{of:a})]}),`
`,e.jsxs(t,{id:"guidance",intro:e.jsxs(e.Fragment,{children:["When to use the navbar and how to organize its links. Adapted from the"," ",e.jsx(n.a,{href:"https://designsystem.digital.gov/components/header/",children:"USWDS header guidance"}),"."]}),title:"Guidance",variant:"guidance",children:[e.jsxs(x,{children:[e.jsx(o,{kind:"use",children:e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"As the header on every page of a site or app"}),`, holding the brand, the main sections and
the user's account menu. Keep it in the same place on every page.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"For a modest number of main sections"}),`, each with at most a handful of subpages in a
dropdown.`]}),`
`]})}),e.jsx(o,{kind:"avoid",children:e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Many sections or a deep hierarchy:"}),` add a side navigation for the lower levels, rather than
long dropdowns.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Switching views within a page:"})," use ",e.jsx(n.a,{href:"?path=/docs/actions-navigation-tabs--docs",children:"Tabs"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Showing where a page sits in the hierarchy:"}),` use
`,e.jsx(n.a,{href:"?path=/docs/actions-navigation-breadcrumbs--docs",children:"Breadcrumbs"})," below the navbar."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Commands, such as Sign out:"})," put them in the ",e.jsx(n.code,{children:"NavbarProfile"})," menu. ",e.jsx(n.code,{children:"NavbarNav"}),` and its
dropdowns are for links to pages.`]}),`
`]})})]}),e.jsx(j,{id:"usability",children:"Usability guidance"}),e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Put the important sections at the top level"}),`, ordered by demand, with the most-used first.
Items that don't fit move into "More", where they're harder to find, so keep the list short.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Use short, plain labels."})," Avoid jargon and internal names."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Organize by what users come to do"}),", not by your organization's structure."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Keep dropdowns short."}),` USWDS suggests six links or fewer. Dropdowns open on click, not on
hover, as USWDS recommends.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Mark the current page."})," Set ",e.jsx(n.code,{children:"active"})," on its ",e.jsx(n.code,{children:"NavbarItem"})," or ",e.jsx(n.code,{children:"NavbarDropdownItem"}),`, and on
the `,e.jsx(n.code,{children:"NavbarDropdown"})," that holds it."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Use familiar icons for ",e.jsx(n.code,{children:"NavbarAction"}),"s"]}),", such as a bell for notifications. The ",e.jsx(n.code,{children:"label"}),` is
read by screen readers but not shown.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Test your navigation with users"}),", and again after you change it."]}),`
`]})]}),`
`,e.jsx(t,{id:"examples",intro:"Common setups, each with its source. Use Show code to copy one.",title:"Examples",children:e.jsx(b,{})}),`
`,e.jsxs(t,{id:"accessibility",intro:"What the navbar handles for you and what you need to add.",title:"Accessibility",variant:"accessibility",children:[e.jsxs(g,{children:[e.jsx(i,{kind:"built-in",children:e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Landmarks and lists:"})," ",e.jsx(n.code,{children:"Navbar"})," is a ",e.jsx(n.code,{children:"<header>"}),", and ",e.jsx(n.code,{children:"NavbarNav"})," is a ",e.jsx(n.code,{children:"<nav>"}),` named "Main"
(change it with `,e.jsx(n.code,{children:"aria-label"}),`). Its items are a list, so screen readers announce how many
there are.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"The current page"})," is marked ",e.jsx(n.code,{children:'aria-current="page"'})," by ",e.jsx(n.code,{children:"active"}),`, and shown by bold text, a
bar and a background. The bold text remains in forced colors (Windows High Contrast).`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Nav dropdowns:"}),` they follow the ARIA disclosure navigation pattern, so their links stay
links in the tab order. The button reports `,e.jsx(n.code,{children:"aria-expanded"}),`, and Enter or Space opens it.
In the bar, Down or Up on the button opens it with focus on the first or last link. Tab, Down
and Up move through its links, Up from the first link returns to the button, and Home and End
jump to the first and last link. Escape closes it and returns focus to the button, and tabbing
away or clicking outside closes it. Only one is open at a time.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Top-level items:"}),` in the bar, Left and Right move between the top-level links and
buttons, and Home and End jump to the first and last. Tab moves through them as well.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Profile menu:"}),` an ARIA menu, as its items are commands. Enter, Space or Down opens it with
focus on the first item. Up, Down, Home and End move between items. Escape closes it and
returns focus to the avatar button; Tab closes it and moves on to what follows the button,
and Shift+Tab closes it and returns to the button.
Switch and checkbox items are checkable menu items with `,e.jsx(n.code,{children:"aria-checked"}),`, and choosing one
leaves the menu open. Disabled items are skipped and can't be chosen.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Small screens:"})," the menu button is named by ",e.jsx(n.code,{children:"toggleLabel"}),` ("Menu") and reports
`,e.jsx(n.code,{children:"aria-expanded"}),`. It follows the actions in focus order, as it does on screen. The open panel
fills the screen below the bar and scrolls on its own, and while it's open the button and
the panel are all that can be reached: the rest of the bar and the page are `,e.jsx(n.code,{children:"inert"}),` and
don't scroll, and Tab cycles from the button through the panel and back. As the panel is one
vertical list, Up and Down move through it in order (the menu button, the top-level items,
the links of an open dropdown and the account items) without opening dropdowns or wrapping,
and Home and End jump to its first and last item. Escape closes an
open dropdown first, then the panel, and returns focus to the button. The profile items
become plain buttons and links in a list named "Account", and its switch and checkbox items
become a `,e.jsx(n.code,{children:"switch"})," and a ",e.jsx(n.code,{children:"checkbox"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Focus after choosing an item:"}),` if the chosen item has focus when what held it closes,
focus returns to the button that opened it: the dropdown's button, the menu button on small
screens, or the avatar button for the profile menu. A top-level link in the bar keeps focus.
This happens as soon as the item is chosen, before your new route renders, so your app can
still move focus after the route changes. If your app moves focus in the item's `,e.jsx(n.code,{children:"onClick"}),`
or `,e.jsx(n.code,{children:"onSelect"}),", the navbar leaves it there."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Actions:"})," a ",e.jsx(n.code,{children:"NavbarAction"})," is named by its ",e.jsx(n.code,{children:"label"}),`, with the badge count added, e.g.
"Notifications (3 unread)" with `,e.jsx(n.code,{children:"badgeLabel"}),`. The icon and the visible badge are hidden from
screen readers.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Focus is visible"}),` on every link and button: a 3px ring, 3.2:1 against white, shown as an
outline in forced colors. Profile menu items show focus with a background instead.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Contrast:"}),` link text is 9.7:1 against white, and the current page's text 6.2:1 on its
background.`]}),`
`]})}),e.jsx(i,{kind:"your-responsibility",children:e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Add a skip link"}),` before the navbar that jumps to your main content, so keyboard users
don't have to tab through the whole navbar on every page.`]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Move focus after a client-side route change."}),` A full page load starts focus at the top
of the page, so the next Tab reaches your skip link. A single-page app keeps focus on the
navbar instead. Move it to the skip link, or to the new page's heading, when the route
changes. Do it in your router rather than on each item, so links outside the navbar are
covered too. With React Router:`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`const location = useLocation();
const skipLinkRef = useRef<HTMLAnchorElement>(null);
const previousKey = useRef(location.key);

useEffect(() => {
  // Only after a navigation: not on the first page load, or StrictMode's second run.
  if (previousKey.current === location.key) return;
  previousKey.current = location.key;
  skipLinkRef.current?.focus();
}, [location.key]);
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"location.key"}),` changes on every navigation, including to the same path. To keep focus in
the navbar and send only the next Tab to the skip link, listen for that Tab instead, and
check that focus is still in the navbar (`,e.jsx(n.code,{children:".vero-navbar"}),") when it's pressed."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsxs(n.strong,{children:["Give each ",e.jsx(n.code,{children:"<nav>"})," a different name"]}),` when the page has more than one, such as a footer
nav: keep "Main" for this one.`]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Name the brand."})," A logo image needs ",e.jsx(n.code,{children:"alt"})," text, such as the product name."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsxs(n.strong,{children:["Write a clear ",e.jsx(n.code,{children:"label"})," for every ",e.jsx(n.code,{children:"NavbarAction"})]}),", and pass ",e.jsx(n.code,{children:"badgeLabel"}),` to say what the
count means, e.g. "3 unread".`]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Name popovers opened from an action."}),` In the Actions example, the notifications panel is
named by its heading through `,e.jsx(n.code,{children:"aria-labelledby"}),"."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Translate the built-in labels"})," for other languages with ",e.jsx(n.code,{children:"aria-label"}),", ",e.jsx(n.code,{children:"toggleLabel"}),` and
`,e.jsx(n.code,{children:"moreLabel"}),"."]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsxs(n.strong,{children:["Prefer ",e.jsx(n.code,{children:"NavbarProfileCheckboxItem"})," to ",e.jsx(n.code,{children:"NavbarProfileSwitchItem"})," for now."]}),` The switch's
off state has 1.25:1 contrast (`,e.jsx(n.a,{href:"https://github.com/capitaltg/vero/issues/205",rel:"nofollow",children:"#205"}),`), and on
and off look the same in Windows High Contrast mode
(`,e.jsx(n.a,{href:"https://github.com/capitaltg/vero/issues/206",rel:"nofollow",children:"#206"}),`). The checkbox's checkmark shows in
both.`]}),`
`]}),`
`,e.jsxs(n.li,{children:[`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Test it in your page."}),` Run the
`,e.jsx(n.a,{href:"https://designsystem.digital.gov/components/header/accessibility-tests/",rel:"nofollow",children:"USWDS header accessibility tests"}),`
on your own site, including a screen reader pass and a check at 400% zoom.`]}),`
`]}),`
`]})})]}),e.jsx(f,{children:e.jsxs(n.p,{children:[`For an accessibility review, see
`,e.jsx(n.a,{href:"https://github.com/capitaltg/vero/issues?q=is%3Aopen+label%3Aa11y+in%3Atitle+Navbar",rel:"nofollow",children:"all open accessibility issues for Navbar"}),`,
and `,e.jsx(n.a,{href:"https://github.com/capitaltg/vero/issues/205",rel:"nofollow",children:"#205"}),` and
`,e.jsx(n.a,{href:"https://github.com/capitaltg/vero/issues/206",rel:"nofollow",children:"#206"}),`, which are titled after Switch, where they
were found.`]})})]}),`
`,e.jsx(t,{id:"api-reference",intro:e.jsxs(e.Fragment,{children:["Each part's props, as declared in Vero's types. Props inherited from standard HTML attributes or Radix, such as ",e.jsx(n.code,{children:"onSelect"})," and ",e.jsx(n.code,{children:"asChild"})," on"," ",e.jsx(n.code,{children:"NavbarProfileItem"}),", aren't listed."]}),title:"API reference",children:e.jsx(v,{components:[w,y,k,N,D,A,T,S,C,I,M]})})]})}function ye(s={}){const{wrapper:n}={...h(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(c,{...s})}):c(s)}export{ye as default};

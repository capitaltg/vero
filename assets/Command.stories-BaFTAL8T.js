import{j as o}from"./jsx-runtime-DSvmvvsx.js";import{C as t,a as I,b as f,c as m}from"./CommandItem-C3ouA8LQ.js";import{C as a}from"./CommandGroup-B87sUfF1.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";import"./utils-DrFeXHBK.js";import"./index-BZ_7vENU.js";import"./index-B6qhCouN.js";import"./index-Dif16jpf.js";import"./index-D9u5JDIl.js";import"./index-wr67L2tu.js";import"./createLucideIcon-BeEkWZrd.js";import"./index-Dv9bFiIu.js";import"./index-71yw2hYF.js";import"./index-hTbK6lay.js";import"./index-BoHuSzbY.js";import"./index-BnbJOCzs.js";import"./index-CdK1fS8A.js";import"./index-CE4V37Zw.js";const g=()=>o.jsxs(t,{className:"rounded-lg border shadow-md",children:[o.jsx(I,{placeholder:"Type a command or search..."}),o.jsx(f,{children:"No results found."}),o.jsxs(a,{heading:"Suggestions",children:[o.jsx(m,{children:"Calendar"}),o.jsx(m,{children:"Search"}),o.jsx(m,{children:"Settings"})]}),o.jsxs(a,{heading:"Recent",children:[o.jsx(m,{children:"Documents"}),o.jsx(m,{children:"Projects"}),o.jsx(m,{children:"Tasks"})]})]});g.__docgenInfo={description:"",methods:[],displayName:"CommandDefault"};const y=`import { Command } from '../src/Command';
import { CommandEmpty } from '../src/CommandEmpty';
import { CommandGroup } from '../src/CommandGroup';
import { CommandInput } from '../src/CommandInput';
import { CommandItem } from '../src/CommandItem';

export const CommandDefault = () => (
  <Command className="rounded-lg border shadow-md">
    <CommandInput placeholder="Type a command or search..." />
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
      <CommandItem>Search</CommandItem>
      <CommandItem>Settings</CommandItem>
    </CommandGroup>
    <CommandGroup heading="Recent">
      <CommandItem>Documents</CommandItem>
      <CommandItem>Projects</CommandItem>
      <CommandItem>Tasks</CommandItem>
    </CommandGroup>
  </Command>
);
`,x=()=>o.jsxs(t,{className:"rounded-lg border shadow-md",children:[o.jsx(I,{placeholder:"Search..."}),o.jsx(f,{children:"No results found."}),o.jsx(m,{children:"Item 1"}),o.jsx(m,{children:"Item 2"}),o.jsx(m,{children:"Item 3"})]});x.__docgenInfo={description:"",methods:[],displayName:"CommandWithoutGroups"};const j=`import { Command } from '../src/Command';
import { CommandEmpty } from '../src/CommandEmpty';
import { CommandInput } from '../src/CommandInput';
import { CommandItem } from '../src/CommandItem';

export const CommandWithoutGroups = () => (
  <Command className="rounded-lg border shadow-md">
    <CommandInput placeholder="Search..." />
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandItem>Item 1</CommandItem>
    <CommandItem>Item 2</CommandItem>
    <CommandItem>Item 3</CommandItem>
  </Command>
);
`,q={title:"Overlays & Feedback/Command",component:t,parameters:{},tags:["!dev"],argTypes:{label:{control:"text",description:"The label of the command menu",table:{type:{summary:"string"}}},shouldFilter:{control:"boolean",description:"Whether to filter results based on search",table:{defaultValue:{summary:"true"},type:{summary:"boolean"}}},loop:{control:"boolean",description:"Whether to loop through items when navigating",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}}}},e={render:()=>o.jsx(g,{}),parameters:{docs:{source:{code:y}}}},r={render:()=>o.jsx(x,{}),parameters:{docs:{source:{code:j}}}};var n,s,d,c,p;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => <CommandDefault />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault
      }
    }
  }
}`,...(d=(s=e.parameters)==null?void 0:s.docs)==null?void 0:d.source},description:{story:`The default command menu with groups and suggestions.
Shows a fully featured command palette with search, groups, and items.`,...(p=(c=e.parameters)==null?void 0:c.docs)==null?void 0:p.description}}};var i,u,l,C,h;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <CommandWithoutGroups />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithoutGroups
      }
    }
  }
}`,...(l=(u=r.parameters)==null?void 0:u.docs)==null?void 0:l.source},description:{story:`A simplified command menu without groups.
Shows a basic list of commands without categorization.`,...(h=(C=r.parameters)==null?void 0:C.docs)==null?void 0:h.description}}};const B=["Default","WithoutGroups"];export{e as Default,r as WithoutGroups,B as __namedExportsOrder,q as default};

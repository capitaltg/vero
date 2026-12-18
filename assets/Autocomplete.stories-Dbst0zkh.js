import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{m as fe}from"./index-D2Jrw3qQ.js";import{r as l}from"./index-B0WjJBI_.js";import{A as c}from"./Autocomplete-Dq5QvoE7.js";import{a as A}from"./utils-DrFeXHBK.js";import{C as ve}from"./check-C42IfL-F.js";import{c as Se}from"./createLucideIcon-BeEkWZrd.js";/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ae=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Oe=Se("star",Ae),be=({value:a="",...i})=>{const[t,s]=l.useState(a);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(c,{...i,getOptionLabel:n=>n.label,getOptionValue:n=>n.value,loadOptions:fe,placeholder:"Search...",value:t,onChange:n=>s(n)}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",t||"none"]})]})};be.__docgenInfo={description:"",methods:[],displayName:"AutocompleteDefault",props:{loadOptions:{required:!1,tsType:{name:"signature",type:"function",raw:"(inputValue: string) => Promise<T[]>",signature:{arguments:[{type:{name:"string"},name:"inputValue"}],return:{name:"Promise",elements:[{name:"Array",elements:[{name:"T"}],raw:"T[]"}],raw:"Promise<T[]>"}}},description:`Async function to fetch options based on user input.
Receives the current input value and returns a promise that resolves to an array of options.
If provided, the component will use async loading instead of static options.`},options:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:`Static array of options to display.
Used when loadOptions is not provided. The component will filter these options based on user input.`},value:{required:!1,tsType:{name:"string"},description:`The currently selected value as a string.
Use an empty string ('') to represent no selection.`,defaultValue:{value:"''",computed:!1}},getOptionValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the unique string value for an option, used for selection matching and onChange.
Without it, every option's value is an empty string, so pass it whenever there are options.`},getOptionLabel:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the display label for an option.
Used as the default label in the dropdown and trigger, and as the field searched when
filtering static options. If not provided, filtering falls back to the option value string.`},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, item?: T) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"T"},name:"item"}],return:{name:"void"}}},description:"Called when the selection changes, with the selected option's value and the option itself.\nClearing the selection calls it with `''` and `undefined`."},renderValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for the selected value shown in the trigger button.
Receives the full selected option object. Falls back to getOptionLabel, then the raw value string.`},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T, isSelected: boolean) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"},{type:{name:"boolean"},name:"isSelected"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for each option in the dropdown.
Receives the option object and whether it's currently selected.
If not provided, defaults to rendering a Check icon and the getOptionLabel value.`},placeholder:{required:!1,tsType:{name:"string"},description:"Text shown on the trigger when no option is selected, and in the search input. Defaults to\n`Select an option...`."},emptyMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when no options match the search input. Defaults to `No results found`."},className:{required:!1,tsType:{name:"string"},description:`Classes for the trigger button, merged after the defaults, such as a width. Put margins
and other spacing on an element around the autocomplete, so the Clear button and the
chevron stay lined up with the trigger.`},listClassName:{required:!1,tsType:{name:"string"},description:"Classes for the options list, merged after the defaults."},maxSuggestions:{required:!1,tsType:{name:"number"},description:"Maximum number of suggestions to display in the dropdown. Defaults to `10`."},debounceMs:{required:!1,tsType:{name:"number"},description:"Debounce delay for async searches in milliseconds. Defaults to `300`."},minSearch:{required:!1,tsType:{name:"number"},description:"Minimum number of characters required before an async search. Defaults to `2`."},loadingMessage:{required:!1,tsType:{name:"string"},description:"Message displayed while loading options asynchronously. Defaults to `Loading...`."},errorMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when an async fetch fails. Defaults to `Failed to load options`."},popoverClassName:{required:!1,tsType:{name:"string"},description:"Additional class names for the popover content (e.g. to set min-width or width)."},zIndex:{required:!1,tsType:{name:"number"},description:"The popover's z-index. Defaults to the `dropdown` value from `configureZIndex`, which\nstarts at `50`."},isDisabled:{required:!1,tsType:{name:"boolean"},description:"Disables the trigger. It stays focusable and is marked `aria-disabled`, but the list\ndoesn't open. Defaults to `false`."},name:{required:!1,tsType:{name:"string"},description:"The name for form submission. When set, the selected value is submitted with the form."},required:{required:!1,tsType:{name:"boolean"},description:"Whether an option is required. The browser blocks the form until one is chosen, showing its\nmessage at the trigger and moving focus to it, unless the form has `noValidate`. Show that\nthe field is required in its label."},autoFocus:{required:!1,tsType:{name:"boolean"},description:"Automatically focuses the autocomplete when the page loads."}},composes:["Omit","AutocompleteFormAttributes"]};const qe=`import { mockSearchLibraries } from '@/mocks';
import { useState } from 'react';
import { Autocomplete } from '../src/Autocomplete';
import { AutocompleteProps } from '../types';

interface AutocompleteOption {
  value: string;
  label: string;
}

export const AutocompleteDefault = ({
  value: initialValue = '',
  ...args
}: AutocompleteProps<AutocompleteOption>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Autocomplete<AutocompleteOption>
        {...args}
        getOptionLabel={o => o.label}
        getOptionValue={o => o.value}
        loadOptions={mockSearchLibraries}
        placeholder="Search..."
        value={value}
        onChange={newValue => setValue(newValue)}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,ye=({value:a="",...i})=>{const[t,s]=l.useState(a);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(c,{...i,getOptionLabel:n=>n.label,getOptionValue:n=>n.value,options:[{value:"react",label:"React",description:"A JavaScript library for building user interfaces",featured:!0},{value:"vue",label:"Vue.js",description:"The Progressive JavaScript Framework",featured:!0},{value:"angular",label:"Angular",description:"A platform for building mobile and desktop web applications"},{value:"svelte",label:"Svelte",description:"Cybernetically enhanced web apps",featured:!0},{value:"next",label:"Next.js",description:"The React Framework for Production"}],placeholder:"Select a framework...",renderOption:(n,x)=>e.jsx("div",{className:"flex w-full items-center justify-between",children:e.jsxs("div",{className:"flex flex-1 items-start gap-1",children:[e.jsx(ve,{className:A("mt-[0.1875rem] h-4 w-4 text-primary-400",x?"opacity-100":"opacity-0")}),e.jsxs("div",{className:"flex flex-1 flex-col",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-medium",children:n.label}),n.featured?e.jsx(Oe,{className:"h-3 w-3 fill-yellow-500 text-yellow-500"}):null]}),n.description?e.jsx("span",{className:"text-xs text-muted-foreground",children:n.description}):null]})]})}),value:t,onChange:n=>s(n)}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",t||"none"]})]})};ye.__docgenInfo={description:"",methods:[],displayName:"AutocompleteWithCustomRender",props:{loadOptions:{required:!1,tsType:{name:"signature",type:"function",raw:"(inputValue: string) => Promise<T[]>",signature:{arguments:[{type:{name:"string"},name:"inputValue"}],return:{name:"Promise",elements:[{name:"Array",elements:[{name:"T"}],raw:"T[]"}],raw:"Promise<T[]>"}}},description:`Async function to fetch options based on user input.
Receives the current input value and returns a promise that resolves to an array of options.
If provided, the component will use async loading instead of static options.`},options:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:`Static array of options to display.
Used when loadOptions is not provided. The component will filter these options based on user input.`},value:{required:!1,tsType:{name:"string"},description:`The currently selected value as a string.
Use an empty string ('') to represent no selection.`,defaultValue:{value:"''",computed:!1}},getOptionValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the unique string value for an option, used for selection matching and onChange.
Without it, every option's value is an empty string, so pass it whenever there are options.`},getOptionLabel:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the display label for an option.
Used as the default label in the dropdown and trigger, and as the field searched when
filtering static options. If not provided, filtering falls back to the option value string.`},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, item?: T) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"T"},name:"item"}],return:{name:"void"}}},description:"Called when the selection changes, with the selected option's value and the option itself.\nClearing the selection calls it with `''` and `undefined`."},renderValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for the selected value shown in the trigger button.
Receives the full selected option object. Falls back to getOptionLabel, then the raw value string.`},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T, isSelected: boolean) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"},{type:{name:"boolean"},name:"isSelected"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for each option in the dropdown.
Receives the option object and whether it's currently selected.
If not provided, defaults to rendering a Check icon and the getOptionLabel value.`},placeholder:{required:!1,tsType:{name:"string"},description:"Text shown on the trigger when no option is selected, and in the search input. Defaults to\n`Select an option...`."},emptyMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when no options match the search input. Defaults to `No results found`."},className:{required:!1,tsType:{name:"string"},description:`Classes for the trigger button, merged after the defaults, such as a width. Put margins
and other spacing on an element around the autocomplete, so the Clear button and the
chevron stay lined up with the trigger.`},listClassName:{required:!1,tsType:{name:"string"},description:"Classes for the options list, merged after the defaults."},maxSuggestions:{required:!1,tsType:{name:"number"},description:"Maximum number of suggestions to display in the dropdown. Defaults to `10`."},debounceMs:{required:!1,tsType:{name:"number"},description:"Debounce delay for async searches in milliseconds. Defaults to `300`."},minSearch:{required:!1,tsType:{name:"number"},description:"Minimum number of characters required before an async search. Defaults to `2`."},loadingMessage:{required:!1,tsType:{name:"string"},description:"Message displayed while loading options asynchronously. Defaults to `Loading...`."},errorMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when an async fetch fails. Defaults to `Failed to load options`."},popoverClassName:{required:!1,tsType:{name:"string"},description:"Additional class names for the popover content (e.g. to set min-width or width)."},zIndex:{required:!1,tsType:{name:"number"},description:"The popover's z-index. Defaults to the `dropdown` value from `configureZIndex`, which\nstarts at `50`."},isDisabled:{required:!1,tsType:{name:"boolean"},description:"Disables the trigger. It stays focusable and is marked `aria-disabled`, but the list\ndoesn't open. Defaults to `false`."},name:{required:!1,tsType:{name:"string"},description:"The name for form submission. When set, the selected value is submitted with the form."},required:{required:!1,tsType:{name:"boolean"},description:"Whether an option is required. The browser blocks the form until one is chosen, showing its\nmessage at the trigger and moving focus to it, unless the form has `noValidate`. Show that\nthe field is required in its label."},autoFocus:{required:!1,tsType:{name:"boolean"},description:"Automatically focuses the autocomplete when the page loads."}},composes:["Omit","AutocompleteFormAttributes"]};const Re=`import { cn } from '@/lib/utils';
import { Check, Star } from 'lucide-react';
import { useState } from 'react';
import { Autocomplete } from '../src/Autocomplete';
import { AutocompleteProps } from '../types';

interface AutocompleteOption {
  value: string;
  label: string;
  description?: string;
  featured?: boolean;
}

export const AutocompleteWithCustomRender = ({
  value: initialValue = '',
  ...args
}: AutocompleteProps<AutocompleteOption>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Autocomplete<AutocompleteOption>
        {...args}
        getOptionLabel={o => o.label}
        getOptionValue={o => o.value}
        options={[
          {
            value: 'react',
            label: 'React',
            description: 'A JavaScript library for building user interfaces',
            featured: true,
          },
          {
            value: 'vue',
            label: 'Vue.js',
            description: 'The Progressive JavaScript Framework',
            featured: true,
          },
          {
            value: 'angular',
            label: 'Angular',
            description: 'A platform for building mobile and desktop web applications',
          },
          {
            value: 'svelte',
            label: 'Svelte',
            description: 'Cybernetically enhanced web apps',
            featured: true,
          },
          { value: 'next', label: 'Next.js', description: 'The React Framework for Production' },
        ]}
        placeholder="Select a framework..."
        renderOption={(option, isSelected) => {
          return (
            <div className="flex w-full items-center justify-between">
              <div className="flex flex-1 items-start gap-1">
                <Check
                  className={cn(
                    'mt-[0.1875rem] h-4 w-4 text-primary-400',
                    isSelected ? 'opacity-100' : 'opacity-0',
                  )}
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{option.label}</span>
                    {option.featured ? (
                      <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                    ) : null}
                  </div>
                  {option.description ? (
                    <span className="text-xs text-muted-foreground">{option.description}</span>
                  ) : null}
                </div>
              </div>
            </div>
          );
        }}
        value={value}
        onChange={newValue => setValue(newValue)}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,De=[{id:"am",firstName:"Alice",lastName:"Martin",department:"Engineering",avatarColor:"bg-blue-500"},{id:"bk",firstName:"Bob",lastName:"Kim",department:"Design",avatarColor:"bg-purple-500"},{id:"cp",firstName:"Clara",lastName:"Patel",department:"Product",avatarColor:"bg-green-500"},{id:"dw",firstName:"David",lastName:"Wu",department:"Engineering",avatarColor:"bg-orange-500"},{id:"en",firstName:"Eva",lastName:"Novak",department:"Design",avatarColor:"bg-pink-500"}];function R({member:a,size:i="md"}){const t=`${a.firstName[0]}${a.lastName[0]}`;return e.jsx("span",{className:A("inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white",a.avatarColor,i==="sm"?"h-5 w-5 text-[0.625rem]":"h-7 w-7 text-xs"),children:t})}const we=()=>{const[a,i]=l.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(c,{getOptionLabel:t=>`${t.firstName} ${t.lastName}`,getOptionValue:t=>t.id,options:De,placeholder:"Select a team member...",renderOption:(t,s)=>e.jsxs("div",{className:"flex w-full items-center gap-3",children:[e.jsx(ve,{className:A("h-4 w-4 shrink-0",s?"opacity-100":"opacity-0")}),e.jsx(R,{member:t}),e.jsxs("div",{className:"flex flex-col",children:[e.jsxs("span",{className:"text-sm font-medium",children:[t.firstName," ",t.lastName]}),e.jsx("span",{className:"text-xs text-muted-foreground",children:t.department})]})]}),renderValue:t=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(R,{member:t,size:"sm"}),e.jsxs("span",{children:[t.firstName," ",t.lastName]})]}),value:a,onChange:i}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected ID: ",a||"none"]})]})};we.__docgenInfo={description:"",methods:[],displayName:"AutocompleteWithRenderValue"};const Ve=`import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { Autocomplete } from '../src/Autocomplete';

interface TeamMember {
  id: string;
  firstName: string;
  lastName: string;
  department: string;
  avatarColor: string;
}

const members: TeamMember[] = [
  {
    id: 'am',
    firstName: 'Alice',
    lastName: 'Martin',
    department: 'Engineering',
    avatarColor: 'bg-blue-500',
  },
  {
    id: 'bk',
    firstName: 'Bob',
    lastName: 'Kim',
    department: 'Design',
    avatarColor: 'bg-purple-500',
  },
  {
    id: 'cp',
    firstName: 'Clara',
    lastName: 'Patel',
    department: 'Product',
    avatarColor: 'bg-green-500',
  },
  {
    id: 'dw',
    firstName: 'David',
    lastName: 'Wu',
    department: 'Engineering',
    avatarColor: 'bg-orange-500',
  },
  {
    id: 'en',
    firstName: 'Eva',
    lastName: 'Novak',
    department: 'Design',
    avatarColor: 'bg-pink-500',
  },
];

function Avatar({ member, size = 'md' }: { member: TeamMember; size?: 'sm' | 'md' }) {
  const initials = \`\${member.firstName[0]}\${member.lastName[0]}\`;
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white',
        member.avatarColor,
        size === 'sm' ? 'h-5 w-5 text-[0.625rem]' : 'h-7 w-7 text-xs',
      )}
    >
      {initials}
    </span>
  );
}

export const AutocompleteWithRenderValue = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <Autocomplete<TeamMember>
        getOptionLabel={m => \`\${m.firstName} \${m.lastName}\`}
        getOptionValue={m => m.id}
        options={members}
        placeholder="Select a team member..."
        renderOption={(member, isSelected) => (
          <div className="flex w-full items-center gap-3">
            <Check className={cn('h-4 w-4 shrink-0', isSelected ? 'opacity-100' : 'opacity-0')} />
            <Avatar member={member} />
            <div className="flex flex-col">
              <span className="text-sm font-medium">
                {member.firstName} {member.lastName}
              </span>
              <span className="text-xs text-muted-foreground">{member.department}</span>
            </div>
          </div>
        )}
        renderValue={member => (
          <div className="flex items-center gap-2">
            <Avatar member={member} size="sm" />
            <span>
              {member.firstName} {member.lastName}
            </span>
          </div>
        )}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected ID: {value || 'none'}</p>
    </div>
  );
};
`,xe=({value:a="",...i})=>{const[t,s]=l.useState(a),[n,x]=l.useState(null),N=[{id:1,name:"Alice Johnson",email:"alice@example.com",role:"Developer"},{id:2,name:"Bob Smith",email:"bob@example.com",role:"Designer"},{id:3,name:"Charlie Brown",email:"charlie@example.com",role:"Manager"},{id:4,name:"Diana Prince",email:"diana@example.com",role:"Developer"},{id:5,name:"Eve Wilson",email:"eve@example.com",role:"Designer"}];return e.jsxs("div",{className:"space-y-4",children:[e.jsx(c,{...i,getOptionLabel:d=>d.name,getOptionValue:d=>String(d.id),options:N,placeholder:"Select a user...",value:t,onChange:(d,S)=>{s(d),x(S||null)}}),n?e.jsxs("div",{className:"rounded-lg border bg-card p-4 text-card-foreground shadow-sm",children:[e.jsx("h3",{className:"mb-2 text-sm font-semibold",children:"Selected User Details"}),e.jsxs("div",{className:"space-y-1 text-sm",children:[e.jsxs("p",{children:[e.jsx("span",{className:"font-medium",children:"Name:"})," ",n.name]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-medium",children:"Email:"})," ",n.email]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-medium",children:"Role:"})," ",n.role]}),e.jsxs("p",{children:[e.jsx("span",{className:"font-medium",children:"ID:"})," ",n.id]})]})]}):e.jsx("p",{className:"text-sm text-muted-foreground",children:"No user selected"})]})};xe.__docgenInfo={description:"",methods:[],displayName:"AutocompleteWithItemCallback",props:{loadOptions:{required:!1,tsType:{name:"signature",type:"function",raw:"(inputValue: string) => Promise<T[]>",signature:{arguments:[{type:{name:"string"},name:"inputValue"}],return:{name:"Promise",elements:[{name:"Array",elements:[{name:"T"}],raw:"T[]"}],raw:"Promise<T[]>"}}},description:`Async function to fetch options based on user input.
Receives the current input value and returns a promise that resolves to an array of options.
If provided, the component will use async loading instead of static options.`},options:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:`Static array of options to display.
Used when loadOptions is not provided. The component will filter these options based on user input.`},value:{required:!1,tsType:{name:"string"},description:`The currently selected value as a string.
Use an empty string ('') to represent no selection.`,defaultValue:{value:"''",computed:!1}},getOptionValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the unique string value for an option, used for selection matching and onChange.
Without it, every option's value is an empty string, so pass it whenever there are options.`},getOptionLabel:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the display label for an option.
Used as the default label in the dropdown and trigger, and as the field searched when
filtering static options. If not provided, filtering falls back to the option value string.`},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, item?: T) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"T"},name:"item"}],return:{name:"void"}}},description:"Called when the selection changes, with the selected option's value and the option itself.\nClearing the selection calls it with `''` and `undefined`."},renderValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for the selected value shown in the trigger button.
Receives the full selected option object. Falls back to getOptionLabel, then the raw value string.`},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T, isSelected: boolean) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"},{type:{name:"boolean"},name:"isSelected"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for each option in the dropdown.
Receives the option object and whether it's currently selected.
If not provided, defaults to rendering a Check icon and the getOptionLabel value.`},placeholder:{required:!1,tsType:{name:"string"},description:"Text shown on the trigger when no option is selected, and in the search input. Defaults to\n`Select an option...`."},emptyMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when no options match the search input. Defaults to `No results found`."},className:{required:!1,tsType:{name:"string"},description:`Classes for the trigger button, merged after the defaults, such as a width. Put margins
and other spacing on an element around the autocomplete, so the Clear button and the
chevron stay lined up with the trigger.`},listClassName:{required:!1,tsType:{name:"string"},description:"Classes for the options list, merged after the defaults."},maxSuggestions:{required:!1,tsType:{name:"number"},description:"Maximum number of suggestions to display in the dropdown. Defaults to `10`."},debounceMs:{required:!1,tsType:{name:"number"},description:"Debounce delay for async searches in milliseconds. Defaults to `300`."},minSearch:{required:!1,tsType:{name:"number"},description:"Minimum number of characters required before an async search. Defaults to `2`."},loadingMessage:{required:!1,tsType:{name:"string"},description:"Message displayed while loading options asynchronously. Defaults to `Loading...`."},errorMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when an async fetch fails. Defaults to `Failed to load options`."},popoverClassName:{required:!1,tsType:{name:"string"},description:"Additional class names for the popover content (e.g. to set min-width or width)."},zIndex:{required:!1,tsType:{name:"number"},description:"The popover's z-index. Defaults to the `dropdown` value from `configureZIndex`, which\nstarts at `50`."},isDisabled:{required:!1,tsType:{name:"boolean"},description:"Disables the trigger. It stays focusable and is marked `aria-disabled`, but the list\ndoesn't open. Defaults to `false`."},name:{required:!1,tsType:{name:"string"},description:"The name for form submission. When set, the selected value is submitted with the form."},required:{required:!1,tsType:{name:"boolean"},description:"Whether an option is required. The browser blocks the form until one is chosen, showing its\nmessage at the trigger and moving focus to it, unless the form has `noValidate`. Show that\nthe field is required in its label."},autoFocus:{required:!1,tsType:{name:"boolean"},description:"Automatically focuses the autocomplete when the page loads."}},composes:["Omit","AutocompleteFormAttributes"]};const je=`import { useState } from 'react';
import { Autocomplete } from '../src/Autocomplete';
import { AutocompleteProps } from '../types';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export const AutocompleteWithItemCallback = ({
  value: initialValue = '',
  ...args
}: AutocompleteProps<User>) => {
  const [value, setValue] = useState<string>(initialValue);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const users: User[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Developer' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Designer' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Manager' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'Developer' },
    { id: 5, name: 'Eve Wilson', email: 'eve@example.com', role: 'Designer' },
  ];

  return (
    <div className="space-y-4">
      <Autocomplete<User>
        {...args}
        getOptionLabel={u => u.name}
        getOptionValue={u => String(u.id)}
        options={users}
        placeholder="Select a user..."
        value={value}
        onChange={(newValue, item) => {
          setValue(newValue);
          setSelectedUser(item || null);
        }}
      />
      {selectedUser ? (
        <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
          <h3 className="mb-2 text-sm font-semibold">Selected User Details</h3>
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-medium">Name:</span> {selectedUser.name}
            </p>
            <p>
              <span className="font-medium">Email:</span> {selectedUser.email}
            </p>
            <p>
              <span className="font-medium">Role:</span> {selectedUser.role}
            </p>
            <p>
              <span className="font-medium">ID:</span> {selectedUser.id}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No user selected</p>
      )}
    </div>
  );
};
`,ke=[{value:"1",label:"Short"},{value:"2",label:"A much longer option label that would overflow"},{value:"3",label:"Another very long label to demonstrate min-width behavior"},{value:"4",label:"Medium length"}],Te=a=>{const[i,t]=l.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(c,{...a,className:"w-72",getOptionLabel:s=>s.label,getOptionValue:s=>s.value,options:ke,placeholder:"Select...",popoverClassName:"min-w-[50rem]",value:i,onChange:s=>t(s)}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",i||"none"]})]})};Te.__docgenInfo={description:"",methods:[],displayName:"AutocompleteMinWidthPopover"};const Me=`import { useState } from 'react';
import { Autocomplete } from '../src/Autocomplete';
import { AutocompleteProps } from '../types';

interface AutocompleteOption {
  value: string;
  label: string;
}

const options: AutocompleteOption[] = [
  { value: '1', label: 'Short' },
  { value: '2', label: 'A much longer option label that would overflow' },
  { value: '3', label: 'Another very long label to demonstrate min-width behavior' },
  { value: '4', label: 'Medium length' },
];

export const AutocompleteMinWidthPopover = (
  args: Partial<AutocompleteProps<AutocompleteOption>>,
) => {
  const [value, setValue] = useState<string>('');
  return (
    <div className="space-y-4">
      <Autocomplete<AutocompleteOption>
        {...args}
        className="w-72"
        getOptionLabel={o => o.label}
        getOptionValue={o => o.value}
        options={options}
        placeholder="Select..."
        popoverClassName="min-w-[50rem]"
        value={value}
        onChange={newValue => setValue(newValue)}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,Ne=({value:a="",...i})=>{const[t,s]=l.useState(a);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(c,{...i,getOptionLabel:n=>n.label,getOptionValue:n=>n.value,options:[{value:"1",label:"Option 1"},{value:"2",label:"Option 2"},{value:"3",label:"Option 3"}],placeholder:"Select an option...",value:t,onChange:n=>s(n)}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",t||"none"]})]})};Ne.__docgenInfo={description:"",methods:[],displayName:"AutocompleteWithStaticOptions",props:{loadOptions:{required:!1,tsType:{name:"signature",type:"function",raw:"(inputValue: string) => Promise<T[]>",signature:{arguments:[{type:{name:"string"},name:"inputValue"}],return:{name:"Promise",elements:[{name:"Array",elements:[{name:"T"}],raw:"T[]"}],raw:"Promise<T[]>"}}},description:`Async function to fetch options based on user input.
Receives the current input value and returns a promise that resolves to an array of options.
If provided, the component will use async loading instead of static options.`},options:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:`Static array of options to display.
Used when loadOptions is not provided. The component will filter these options based on user input.`},value:{required:!1,tsType:{name:"string"},description:`The currently selected value as a string.
Use an empty string ('') to represent no selection.`,defaultValue:{value:"''",computed:!1}},getOptionValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the unique string value for an option, used for selection matching and onChange.
Without it, every option's value is an empty string, so pass it whenever there are options.`},getOptionLabel:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:`Derives the display label for an option.
Used as the default label in the dropdown and trigger, and as the field searched when
filtering static options. If not provided, filtering falls back to the option value string.`},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, item?: T) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"T"},name:"item"}],return:{name:"void"}}},description:"Called when the selection changes, with the selected option's value and the option itself.\nClearing the selection calls it with `''` and `undefined`."},renderValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for the selected value shown in the trigger button.
Receives the full selected option object. Falls back to getOptionLabel, then the raw value string.`},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T, isSelected: boolean) => React.ReactNode",signature:{arguments:[{type:{name:"T"},name:"option"},{type:{name:"boolean"},name:"isSelected"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:`Custom render function for each option in the dropdown.
Receives the option object and whether it's currently selected.
If not provided, defaults to rendering a Check icon and the getOptionLabel value.`},placeholder:{required:!1,tsType:{name:"string"},description:"Text shown on the trigger when no option is selected, and in the search input. Defaults to\n`Select an option...`."},emptyMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when no options match the search input. Defaults to `No results found`."},className:{required:!1,tsType:{name:"string"},description:`Classes for the trigger button, merged after the defaults, such as a width. Put margins
and other spacing on an element around the autocomplete, so the Clear button and the
chevron stay lined up with the trigger.`},listClassName:{required:!1,tsType:{name:"string"},description:"Classes for the options list, merged after the defaults."},maxSuggestions:{required:!1,tsType:{name:"number"},description:"Maximum number of suggestions to display in the dropdown. Defaults to `10`."},debounceMs:{required:!1,tsType:{name:"number"},description:"Debounce delay for async searches in milliseconds. Defaults to `300`."},minSearch:{required:!1,tsType:{name:"number"},description:"Minimum number of characters required before an async search. Defaults to `2`."},loadingMessage:{required:!1,tsType:{name:"string"},description:"Message displayed while loading options asynchronously. Defaults to `Loading...`."},errorMessage:{required:!1,tsType:{name:"string"},description:"Message displayed when an async fetch fails. Defaults to `Failed to load options`."},popoverClassName:{required:!1,tsType:{name:"string"},description:"Additional class names for the popover content (e.g. to set min-width or width)."},zIndex:{required:!1,tsType:{name:"number"},description:"The popover's z-index. Defaults to the `dropdown` value from `configureZIndex`, which\nstarts at `50`."},isDisabled:{required:!1,tsType:{name:"boolean"},description:"Disables the trigger. It stays focusable and is marked `aria-disabled`, but the list\ndoesn't open. Defaults to `false`."},name:{required:!1,tsType:{name:"string"},description:"The name for form submission. When set, the selected value is submitted with the form."},required:{required:!1,tsType:{name:"boolean"},description:"Whether an option is required. The browser blocks the form until one is chosen, showing its\nmessage at the trigger and moving focus to it, unless the form has `noValidate`. Show that\nthe field is required in its label."},autoFocus:{required:!1,tsType:{name:"boolean"},description:"Automatically focuses the autocomplete when the page loads."}},composes:["Omit","AutocompleteFormAttributes"]};const Le=`import { useState } from 'react';
import { Autocomplete } from '../src/Autocomplete';
import { AutocompleteProps } from '../types';

interface AutocompleteOption {
  value: string;
  label: string;
}

export const AutocompleteWithStaticOptions = ({
  value: initialValue = '',
  ...args
}: AutocompleteProps<AutocompleteOption>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Autocomplete<AutocompleteOption>
        {...args}
        getOptionLabel={o => o.label}
        getOptionValue={o => o.value}
        options={[
          { value: '1', label: 'Option 1' },
          { value: '2', label: 'Option 2' },
          { value: '3', label: 'Option 3' },
        ]}
        placeholder="Select an option..."
        value={value}
        onChange={newValue => setValue(newValue)}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,We=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],Ce=()=>{const[a,i]=l.useState(""),[t,s]=l.useState([]),[n,x]=l.useState(""),N=l.useRef(null),d=l.useRef(performance.now()),S=l.useRef(0),O=(o,u)=>{s(r=>[...r,{id:S.current++,at:Math.round(performance.now()-d.current),kind:o,text:u}])};return l.useEffect(()=>{const o=N.current;if(!o)return;let u=null,r=null;const C=()=>{if(!u)return;const p=u.textContent??"";x(p),p.trim().length>0&&O("announce",p)},T=()=>{const p=o.querySelector('[role="status"][aria-live]');p&&p!==u&&(u=p,r==null||r.disconnect(),r=new MutationObserver(C),r.observe(u,{childList:!0,characterData:!0,subtree:!0}),C())},q=new MutationObserver(T);return q.observe(o,{childList:!0,subtree:!0}),T(),()=>{q.disconnect(),r==null||r.disconnect()}},[]),l.useEffect(()=>{const o=u=>{var T;const r=u.target;if(!r||r===document.body)return;const C=r.getAttribute("aria-label")||((T=r.textContent)==null?void 0:T.trim().slice(0,60))||r.tagName.toLowerCase();O("focus",`${r.tagName.toLowerCase()}: "${C}"`)};return document.addEventListener("focusin",o),()=>document.removeEventListener("focusin",o)},[]),e.jsxs("div",{className:"grid gap-6 md:grid-cols-2",style:{maxWidth:720},children:[e.jsxs("div",{ref:N,className:"space-y-3",children:[e.jsx(c,{getOptionLabel:o=>o.label,getOptionValue:o=>o.value,options:We,placeholder:"Select a framework...",value:a,onChange:i}),e.jsxs("p",{"aria-hidden":"true",className:"text-sm text-muted-foreground",children:["Selected value: ",e.jsx("span",{className:"font-medium",children:a||"none"})]})]}),e.jsxs("div",{"aria-hidden":"true",className:"space-y-4",children:[e.jsxs("div",{className:"bg-muted/40 rounded-md border p-3",children:[e.jsx("div",{className:"mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground",children:"Current live-region text"}),e.jsx("div",{className:"min-h-6 font-mono text-sm",children:n||"(empty)"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-wide text-muted-foreground",children:"Event log (ms)"}),e.jsx("button",{className:"rounded border px-2 py-0.5 text-xs hover:bg-muted",type:"button",onClick:()=>s([]),children:"Clear"})]}),e.jsx("ol",{className:"max-h-80 space-y-1 overflow-y-auto rounded-md border p-2 font-mono text-xs",children:t.length===0?e.jsx("li",{className:"text-muted-foreground",children:"No events yet — open the list, type, and select an option."}):t.map(o=>e.jsxs("li",{className:o.kind==="announce"?"text-foreground":"text-muted-foreground",children:[e.jsxs("span",{className:"tabular-nums",children:[String(o.at).padStart(5," "),"ms"]})," ",e.jsx("span",{className:"font-semibold",children:o.kind==="announce"?"📢 announce":"🎯 focus  "})," ",o.text]},o.id))})]})]})};Ce.__docgenInfo={description:`Debug harness for the Autocomplete's screen-reader announcements.

It does NOT read the component's internal state. Instead it watches the real
DOM — the same thing a screen reader consumes:
  1. a MutationObserver on the visually-hidden \`[role="status"][aria-live]\`
     live region, logging every text change (this is what would be spoken);
  2. document \`focusin\` events, so we can see where focus lands relative to
     an announcement (focus moving to the trigger can interrupt a polite
     announcement in real screen readers).

The live-region text is also mirrored into a visible (but aria-hidden) panel
so you can literally see what is queued for the screen reader.`,methods:[],displayName:"AutocompleteAnnouncementDebug"};const Ie=`import { useEffect, useRef, useState } from 'react';
import { Autocomplete } from '../src/Autocomplete';

interface AutocompleteOption {
  value: string;
  label: string;
}

const options: AutocompleteOption[] = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

interface LogEntry {
  id: number;
  at: number;
  kind: 'announce' | 'focus';
  text: string;
}

/**
 * Debug harness for the Autocomplete's screen-reader announcements.
 *
 * It does NOT read the component's internal state. Instead it watches the real
 * DOM — the same thing a screen reader consumes:
 *   1. a MutationObserver on the visually-hidden \`[role="status"][aria-live]\`
 *      live region, logging every text change (this is what would be spoken);
 *   2. document \`focusin\` events, so we can see where focus lands relative to
 *      an announcement (focus moving to the trigger can interrupt a polite
 *      announcement in real screen readers).
 *
 * The live-region text is also mirrored into a visible (but aria-hidden) panel
 * so you can literally see what is queued for the screen reader.
 */
export const AutocompleteAnnouncementDebug = () => {
  const [value, setValue] = useState('');
  const [log, setLog] = useState<LogEntry[]>([]);
  const [liveText, setLiveText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<number>(performance.now());
  const idRef = useRef(0);

  const push = (kind: LogEntry['kind'], text: string) => {
    setLog(prev => [
      ...prev,
      { id: idRef.current++, at: Math.round(performance.now() - startRef.current), kind, text },
    ]);
  };

  // Watch the real live region for text changes — this is what a screen reader
  // announces. Re-attach whenever the region node appears/changes.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let region: HTMLElement | null = null;
    let regionObserver: MutationObserver | null = null;

    const readRegion = () => {
      if (!region) return;
      const text = region.textContent ?? '';
      setLiveText(text);
      if (text.trim().length > 0) push('announce', text);
    };

    const attach = () => {
      const found = container.querySelector<HTMLElement>('[role="status"][aria-live]');
      if (found && found !== region) {
        region = found;
        regionObserver?.disconnect();
        regionObserver = new MutationObserver(readRegion);
        regionObserver.observe(region, { childList: true, characterData: true, subtree: true });
        readRegion();
      }
    };

    // The live region is always mounted, but re-attach defensively if the tree
    // changes (e.g. the popover opening/closing re-renders siblings).
    const treeObserver = new MutationObserver(attach);
    treeObserver.observe(container, { childList: true, subtree: true });
    attach();

    return () => {
      treeObserver.disconnect();
      regionObserver?.disconnect();
    };
  }, []);

  // Track focus moves so we can correlate them with announcements.
  useEffect(() => {
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el || el === document.body) return;
      const label =
        el.getAttribute('aria-label') ||
        el.textContent?.trim().slice(0, 60) ||
        el.tagName.toLowerCase();
      push('focus', \`\${el.tagName.toLowerCase()}: "\${label}"\`);
    };
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-2" style={{ maxWidth: 720 }}>
      <div ref={containerRef} className="space-y-3">
        <Autocomplete<AutocompleteOption>
          getOptionLabel={o => o.label}
          getOptionValue={o => o.value}
          options={options}
          placeholder="Select a framework..."
          value={value}
          onChange={setValue}
        />
        {/* aria-hidden so the screen reader hears only the Autocomplete's own
            announcements, not this debug readout. */}
        <p aria-hidden="true" className="text-sm text-muted-foreground">
          Selected value: <span className="font-medium">{value || 'none'}</span>
        </p>
      </div>

      <div aria-hidden="true" className="space-y-4">
        {/* Visible mirror of the live region. aria-hidden so it is NOT itself
            announced — it only lets you see what the real region holds. Kept to
            the right of (and above the event log, not below) the autocomplete so
            the open dropdown never covers it. */}
        <div className="bg-muted/40 rounded-md border p-3">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Current live-region text
          </div>
          <div className="min-h-6 font-mono text-sm">{liveText || '(empty)'}</div>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Event log (ms)
          </div>
          <button
            className="rounded border px-2 py-0.5 text-xs hover:bg-muted"
            type="button"
            onClick={() => setLog([])}
          >
            Clear
          </button>
        </div>
        <ol className="max-h-80 space-y-1 overflow-y-auto rounded-md border p-2 font-mono text-xs">
          {log.length === 0 ? (
            <li className="text-muted-foreground">
              No events yet — open the list, type, and select an option.
            </li>
          ) : (
            log.map(entry => (
              <li
                key={entry.id}
                className={entry.kind === 'announce' ? 'text-foreground' : 'text-muted-foreground'}
              >
                <span className="tabular-nums">{String(entry.at).padStart(5, ' ')}ms</span>{' '}
                <span className="font-semibold">
                  {entry.kind === 'announce' ? '📢 announce' : '🎯 focus  '}
                </span>{' '}
                {entry.text}
              </li>
            ))
          )}
        </ol>
      </div>
    </div>
  );
};
`,Pe={title:"Data & Display/Autocomplete",component:c,parameters:{},argTypes:{value:{control:"text",table:{type:{summary:"string"}}},placeholder:{control:"text",table:{type:{summary:"string"}}},emptyMessage:{control:"text",table:{type:{summary:"string"}}},loadingMessage:{control:"text",table:{type:{summary:"string"}}},errorMessage:{control:"text",table:{type:{summary:"string"}}},maxSuggestions:{control:"number",table:{type:{summary:"number"}}},debounceMs:{control:"number",table:{type:{summary:"number"}}},minSearch:{control:"number",table:{type:{summary:"number"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},className:{type:"string"},listClassName:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},m={args:{loadOptions:fe,getOptionValue:a=>a.value,getOptionLabel:a=>a.label,value:"",onChange:()=>{},placeholder:"Search..."}},h={render:()=>e.jsx(be,{value:"",onChange:()=>{}}),args:{},parameters:{docs:{source:{code:qe,language:"tsx"}}}},g={render:()=>e.jsx(Ne,{value:"",onChange:()=>{}}),args:{},parameters:{docs:{source:{code:Le,language:"tsx"}}}},f={render:()=>e.jsx(we,{}),args:{},parameters:{docs:{source:{code:Ve,language:"tsx"}}}},v={render:()=>e.jsx(ye,{value:"",onChange:()=>{}}),args:{},parameters:{docs:{source:{code:Re,language:"tsx"}}}},b={render:()=>e.jsx(xe,{value:"",onChange:()=>{}}),args:{},parameters:{docs:{source:{code:je,language:"tsx"}}}},y={render:()=>e.jsx(Te,{value:"",onChange:()=>{}}),args:{},parameters:{docs:{description:{story:"Uses a fixed-width trigger, which demonstrates ellipsis when the label content is too long. The popover content uses popoverClassName to set a minimum width, so it can grow when options are wider. Open the dropdown to see it expand for long labels."},source:{code:Me,language:"tsx"}}}},w={render:()=>e.jsx(Ce,{}),args:{},tags:["docs-hidden"],parameters:{docs:{source:{code:Ie,language:"tsx"}}}};var D,V,j,k,M;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    loadOptions: mockSearchLibraries,
    getOptionValue: (o: {
      value: string;
    }) => o.value,
    getOptionLabel: (o: {
      label: string;
    }) => o.label,
    value: '',
    onChange: () => {},
    placeholder: 'Search...'
  } as unknown as Story['args']
}`,...(j=(V=m.parameters)==null?void 0:V.docs)==null?void 0:j.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(M=(k=m.parameters)==null?void 0:k.docs)==null?void 0:M.description}}};var L,W,I,P,U;h.parameters={...h.parameters,docs:{...(L=h.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <AutocompleteDefault value="" onChange={() => {}} />,
  // @ts-expect-error - Storybook can't properly infer generic types
  args: {},
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault,
        language: 'tsx'
      }
    }
  }
}`,...(I=(W=h.parameters)==null?void 0:W.docs)==null?void 0:I.source},description:{story:`The default state of the Autocomplete component with async loading of options.
This demonstrates the basic functionality with a search input that loads results after a delay.
Search for "React" to see results.`,...(U=(P=h.parameters)==null?void 0:P.docs)==null?void 0:U.description}}};var E,F,_,z,$;g.parameters={...g.parameters,docs:{...(E=g.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <AutocompleteWithStaticOptions value="" onChange={() => {}} />,
  // @ts-expect-error - Storybook can't properly infer generic types
  args: {},
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithStaticOptions,
        language: 'tsx'
      }
    }
  }
}`,...(_=(F=g.parameters)==null?void 0:F.docs)==null?void 0:_.source},description:{story:`An example of the Autocomplete component with static options instead of async loading.
This shows how the component behaves with a predefined list of options.`,...($=(z=g.parameters)==null?void 0:z.docs)==null?void 0:$.description}}};var B,J,K,H,Z;f.parameters={...f.parameters,docs:{...(B=f.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <AutocompleteWithRenderValue />,
  // @ts-expect-error - Storybook can't properly infer generic types
  args: {},
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithRenderValue,
        language: 'tsx'
      }
    }
  }
}`,...(K=(J=f.parameters)==null?void 0:J.docs)==null?void 0:K.source},description:{story:"Uses `renderValue` and `renderOption` together with `getOptionValue` — no `labelKey` or\n`valueKey` needed. `renderValue` controls what appears in the trigger after a selection;\n`renderOption` controls each row in the dropdown.",...(Z=(H=f.parameters)==null?void 0:H.docs)==null?void 0:Z.description}}};var G,Q,X,Y,ee;v.parameters={...v.parameters,docs:{...(G=v.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <AutocompleteWithCustomRender value="" onChange={() => {}} />,
  // @ts-expect-error - Storybook can't properly infer generic types
  args: {},
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithCustomRender,
        language: 'tsx'
      }
    }
  }
}`,...(X=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:X.source},description:{story:`An example of the Autocomplete component with a custom renderOption function.
This demonstrates how to customize the appearance of each option, including showing
additional information like descriptions and featured badges.`,...(ee=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:ee.description}}};var te,ne,ae,se,oe;b.parameters={...b.parameters,docs:{...(te=b.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => <AutocompleteWithItemCallback value="" onChange={() => {}} />,
  // @ts-expect-error - Storybook can't properly infer generic types
  args: {},
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithItemCallback,
        language: 'tsx'
      }
    }
  }
}`,...(ae=(ne=b.parameters)==null?void 0:ne.docs)==null?void 0:ae.source},description:{story:`An example of the Autocomplete component using the full item object from the onChange callback.
This demonstrates how to access the complete option object (not just the value) when a selection
is made, which is useful for displaying additional information or performing actions with the full data.`,...(oe=(se=b.parameters)==null?void 0:se.docs)==null?void 0:oe.description}}};var re,ie,le,ue,ce;y.parameters={...y.parameters,docs:{...(re=y.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => <AutocompleteMinWidthPopover value="" onChange={() => {}} />,
  // @ts-expect-error - Storybook can't properly infer generic types
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Uses a fixed-width trigger, which demonstrates ellipsis when the label content is too long. The popover content uses popoverClassName to set a minimum width, so it can grow when options are wider. Open the dropdown to see it expand for long labels.'
      },
      source: {
        code: sourceCodeMinWidthPopover,
        language: 'tsx'
      }
    }
  }
}`,...(le=(ie=y.parameters)==null?void 0:ie.docs)==null?void 0:le.source},description:{story:"Uses a fixed-width trigger (demonstrates ellipsis when the label is too long). Popover\nuses `popoverClassName` so it can be wider than the trigger - the dropdown expands to\nfit long option labels.",...(ce=(ue=y.parameters)==null?void 0:ue.docs)==null?void 0:ce.description}}};var de,pe,me,he,ge;w.parameters={...w.parameters,docs:{...(de=w.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <AutocompleteAnnouncementDebug />,
  // @ts-expect-error - Storybook can't properly infer generic types
  args: {},
  // A debugging aid: in the sidebar, but not on the docs page.
  tags: ['docs-hidden'],
  parameters: {
    docs: {
      source: {
        code: sourceCodeAnnouncementDebug,
        language: 'tsx'
      }
    }
  }
}`,...(me=(pe=w.parameters)==null?void 0:pe.docs)==null?void 0:me.source},description:{story:`Debug harness for the screen-reader announcements (508). It watches the real
\`[role="status"][aria-live]\` live region with a MutationObserver and logs
every text change — this is exactly what a screen reader would speak — plus
focus moves, so announcements and focus changes can be correlated on a
timeline. The "Current live-region text" panel mirrors the region visibly
(the panels are \`aria-hidden\` so they are not themselves announced).

To debug: open the list (the count, instructions, and first suggestion are
announced, e.g. "There are 3 suggestions, use the up and down arrow keys to
browse. React, 1 of 3."), arrow through the options (each highlighted option
is announced, e.g. "Vue, selected"), narrow to one result ("There is 1
suggestion, ... Angular, 1 of 1."), search for nothing ("No results found"),
and select an option ("<label> selected", then focus returns to the trigger).`,...(ge=(he=w.parameters)==null?void 0:he.docs)==null?void 0:ge.description}}};const Ue=["Playground","Default","WithStaticOptions","WithRenderValue","WithCustomRender","WithItemCallback","MinWidthPopover","AnnouncementDebug"],Ke=Object.freeze(Object.defineProperty({__proto__:null,AnnouncementDebug:w,Default:h,MinWidthPopover:y,Playground:m,WithCustomRender:v,WithItemCallback:b,WithRenderValue:f,WithStaticOptions:g,__namedExportsOrder:Ue,default:Pe},Symbol.toStringTag,{value:"Module"}));export{Ke as A,m as P};

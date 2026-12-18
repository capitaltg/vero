import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{A as le}from"./A11yDebugHarness-CvY3sIf7.js";import{r}from"./index-B0WjJBI_.js";import{C as l}from"./Combobox-X545btQ2.js";const re=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],Y=()=>{const[o,t]=r.useState("");return e.jsxs(le,{children:[e.jsx(l,{options:re,placeholder:"Select framework...",value:o,onChange:t}),e.jsxs("p",{"aria-hidden":"true",className:"text-sm text-muted-foreground",children:["Selected value: ",e.jsx("span",{className:"font-medium",children:o||"none"})]})]})};Y.__docgenInfo={description:`Debug harness for the Combobox's screen-reader output. Focus the trigger to
confirm its accessible name reads back the field label + the selected value,
and watch focus/live-region events as you open and choose an option.`,methods:[],displayName:"ComboboxAnnouncementDebug"};const ne=`import { A11yDebugHarness } from '@/stories/A11yDebugHarness';
import { useState } from 'react';
import { Combobox } from '../src/Combobox';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

/**
 * Debug harness for the Combobox's screen-reader output. Focus the trigger to
 * confirm its accessible name reads back the field label + the selected value,
 * and watch focus/live-region events as you open and choose an option.
 */
export const ComboboxAnnouncementDebug = () => {
  const [value, setValue] = useState('');
  return (
    <A11yDebugHarness>
      <Combobox
        options={options}
        placeholder="Select framework..."
        value={value}
        onChange={setValue}
      />
      {/* aria-hidden so the screen reader only reads the Combobox itself. */}
      <p aria-hidden="true" className="text-sm text-muted-foreground">
        Selected value: <span className="font-medium">{value || 'none'}</span>
      </p>
    </A11yDebugHarness>
  );
};
`,ue=[{value:"US",label:"United States"},{value:"CA",label:"Canada"},{value:"GB",label:"United Kingdom"},{value:"MX",label:"Mexico"},{value:"AU",label:"Australia"}],ie=(o,t)=>{const a=t.toLowerCase().trim();return a.length===0||o.toLowerCase()===a?1:0},Z=({value:o="",...t})=>{const[a,s]=r.useState(o);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{...t,filter:ie,options:ue,placeholder:"Select country...",searchPlaceholder:"Type exact code (e.g. US, CA, GB)...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value (programmatic):"," ",e.jsx("code",{className:"rounded bg-muted px-1",children:a||"none"})]}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["This example uses a custom filter: only the option whose value ",e.jsx("em",{children:"exactly"}),' matches your search is shown (e.g. type "US" to see United States). Leave the search empty to see all options.']})]})};Z.__docgenInfo={description:"",methods:[],displayName:"ComboboxCustomFilter",props:{value:{defaultValue:{value:"''",computed:!1},required:!1}}};const ce=`import { useState } from 'react';
import { Combobox } from '../src/Combobox';
import { ComboboxProps } from '../types';

const options = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'MX', label: 'Mexico' },
  { value: 'AU', label: 'Australia' },
];

/**
 * Custom filter: only show an option when the search exactly matches its value (case-insensitive).
 * Empty search shows all options. Compare to the default filter, which matches substring anywhere
 * in both value and label (e.g. "uni" matches United States).
 */
const filterExactMatch = (value: string, search: string) => {
  const s = search.toLowerCase().trim();
  if (s.length === 0) return 1;
  return value.toLowerCase() === s ? 1 : 0;
};

export const ComboboxCustomFilter = ({
  value: initialValue = '',
  ...args
}: Partial<ComboboxProps>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Combobox
        {...args}
        filter={filterExactMatch}
        options={options}
        placeholder="Select country..."
        searchPlaceholder="Type exact code (e.g. US, CA, GB)..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected value (programmatic):{' '}
        <code className="rounded bg-muted px-1">{value || 'none'}</code>
      </p>
      <p className="text-sm text-muted-foreground">
        This example uses a custom filter: only the option whose value <em>exactly</em> matches your
        search is shown (e.g. type &quot;US&quot; to see United States). Leave the search empty to
        see all options.
      </p>
    </div>
  );
};
`,de=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],ee=({value:o="",...t})=>{const[a,s]=r.useState(o);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{...t,emptyMessage:"No frameworks found",options:de,placeholder:"Choose your framework",searchPlaceholder:"Search frameworks...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",a||"none"]})]})};ee.__docgenInfo={description:"",methods:[],displayName:"ComboboxCustomPlaceholders",props:{value:{defaultValue:{value:"''",computed:!1},required:!1}}};const me=`import { useState } from 'react';
import { Combobox } from '../src/Combobox';
import { ComboboxProps } from '../types';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

export const ComboboxCustomPlaceholders = ({
  value: initialValue = '',
  ...args
}: Partial<ComboboxProps>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Combobox
        {...args}
        emptyMessage="No frameworks found"
        options={options}
        placeholder="Choose your framework"
        searchPlaceholder="Search frameworks..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,pe=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],oe=({value:o="",...t})=>{const[a,s]=r.useState(o);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{...t,options:pe,placeholder:"Select framework...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",a||"none"]})]})};oe.__docgenInfo={description:"",methods:[],displayName:"ComboboxDefault",props:{value:{defaultValue:{value:"''",computed:!1},required:!1}}};const be=`import { useState } from 'react';
import { Combobox } from '../src/Combobox';
import { ComboboxProps } from '../types';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

export const ComboboxDefault = ({ value: initialValue = '', ...args }: Partial<ComboboxProps>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Combobox
        {...args}
        options={options}
        placeholder="Select framework..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,he=[{value:"US",label:"United States"},{value:"CA",label:"Canada"},{value:"GB",label:"United Kingdom"},{value:"MX",label:"Mexico"},{value:"AU",label:"Australia"}],ae=({value:o="",...t})=>{const[a,s]=r.useState(o);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{...t,options:he,placeholder:"Select country...",searchPlaceholder:"Search by name or code...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value (programmatic):"," ",e.jsx("code",{className:"rounded bg-muted px-1",children:a||"none"})]}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:[`Try searching by label (e.g. "United") or by value (e.g. "US"). The stored value is always the option's `,e.jsx("code",{children:"value"})," (e.g. US, GB)."]})]})};ae.__docgenInfo={description:"",methods:[],displayName:"ComboboxFiltering",props:{value:{defaultValue:{value:"''",computed:!1},required:!1}}};const ge=`import { useState } from 'react';
import { Combobox } from '../src/Combobox';
import { ComboboxProps } from '../types';

const options = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'MX', label: 'Mexico' },
  { value: 'AU', label: 'Australia' },
];

export const ComboboxFiltering = ({
  value: initialValue = '',
  ...args
}: Partial<ComboboxProps>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Combobox
        {...args}
        options={options}
        placeholder="Select country..."
        searchPlaceholder="Search by name or code..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected value (programmatic):{' '}
        <code className="rounded bg-muted px-1">{value || 'none'}</code>
      </p>
      <p className="text-sm text-muted-foreground">
        Try searching by label (e.g. &quot;United&quot;) or by value (e.g. &quot;US&quot;). The
        stored value is always the option&apos;s <code>value</code> (e.g. US, GB).
      </p>
    </div>
  );
};
`,ve=[{value:"1",label:"Short"},{value:"2",label:"A much longer option label that would overflow"},{value:"3",label:"Another very long label to demonstrate min-width behavior"},{value:"4",label:"Medium length"}],te=o=>{const[t,a]=r.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{...o,className:"w-72",options:ve,placeholder:"Select...",popoverClassName:"min-w-[50rem]",value:t,onChange:a}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",t||"none"]})]})};te.__docgenInfo={description:"",methods:[],displayName:"ComboboxMinWidthPopover"};const xe=`import { useState } from 'react';
import { Combobox } from '../src/Combobox';
import { ComboboxProps } from '../types';

const options = [
  { value: '1', label: 'Short' },
  { value: '2', label: 'A much longer option label that would overflow' },
  { value: '3', label: 'Another very long label to demonstrate min-width behavior' },
  { value: '4', label: 'Medium length' },
];

export const ComboboxMinWidthPopover = (args: Partial<ComboboxProps>) => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <Combobox
        {...args}
        className="w-72"
        options={options}
        placeholder="Select..."
        popoverClassName="min-w-[50rem]"
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,fe=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],se=({value:o="react",...t})=>{const[a,s]=r.useState(o);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(l,{...t,options:fe,placeholder:"Select framework...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",a||"none"]})]})};se.__docgenInfo={description:"",methods:[],displayName:"ComboboxWithValue",props:{value:{defaultValue:{value:"'react'",computed:!1},required:!1}}};const Ce=`import { useState } from 'react';
import { Combobox } from '../src/Combobox';
import { ComboboxProps } from '../types';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

export const ComboboxWithValue = ({
  value: initialValue = 'react',
  ...args
}: Partial<ComboboxProps>) => {
  const [value, setValue] = useState<string>(initialValue);
  return (
    <div className="space-y-4">
      <Combobox
        {...args}
        options={options}
        placeholder="Select framework..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,ye={title:"Inputs & Forms/Combobox",component:l,parameters:{docs:{description:{component:"Combobox is a searchable single-select dropdown. Users pick one option from a list; the trigger shows the selected option’s label, and the stored value is always the option’s `value`. Search filters the list by both label and value (case-insensitive substring) by default; you can pass a custom `filter` for different matching behavior. Use it when the list is long enough that typing to narrow options is helpful, and when you need a stable programmatic value (e.g. codes or IDs) while showing friendly labels."}}},argTypes:{value:{control:"text",table:{type:{summary:"string"}}},placeholder:{control:"text",table:{type:{summary:"string"}}},searchPlaceholder:{control:"text",table:{type:{summary:"string"}}},emptyMessage:{control:"text",table:{type:{summary:"string"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},className:{type:"string"},listClassName:{type:"string"},popoverClassName:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},filter:{table:{type:{summary:"(value: string, search: string) => number"}}}}},h=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],n={args:{options:h,value:"",placeholder:"Select framework...",onChange:()=>{}}},u={render:o=>e.jsx(oe,{...o}),args:{options:h,value:"",placeholder:"Select framework...",onChange:()=>{}},parameters:{docs:{source:{code:be,language:"tsx"}}}},i={render:o=>e.jsx(se,{...o}),args:{options:h,value:"react",placeholder:"Select framework...",onChange:()=>{}},parameters:{docs:{source:{code:Ce,language:"tsx"}}}},c={render:o=>e.jsx(ee,{...o}),args:{options:h,value:"",placeholder:"Choose your framework",searchPlaceholder:"Search frameworks...",emptyMessage:"No frameworks found",onChange:()=>{}},parameters:{docs:{source:{code:me,language:"tsx"}}}},Se=[{value:"US",label:"United States"},{value:"CA",label:"Canada"},{value:"GB",label:"United Kingdom"},{value:"MX",label:"Mexico"},{value:"AU",label:"Australia"}],p={render:o=>e.jsx(ae,{...o}),args:{options:Se,value:"",onChange:()=>{}},parameters:{docs:{description:{story:"Default filtering: search matches both the option label and value (case-insensitive substring). The stored value is always the option’s `value` (e.g. country code). Try searching by label (“United”) or by value (“US”)."},source:{code:ge,language:"tsx"}}}},we=[{value:"US",label:"United States"},{value:"CA",label:"Canada"},{value:"GB",label:"United Kingdom"},{value:"MX",label:"Mexico"},{value:"AU",label:"Australia"}],b={render:o=>e.jsx(Z,{...o}),args:{options:we,value:"",onChange:()=>{}},parameters:{docs:{description:{story:"Custom `filter` prop: only show the option when the search exactly matches its value. Type a full country code (e.g. US, CA, GB) to see that single option; leave search empty to see all. Contrast with the default filter, which matches substring anywhere in value or label."},source:{code:ce,language:"tsx"}}}},d={render:o=>e.jsx(te,{...o}),args:{options:[],value:"",onChange:()=>{}},parameters:{docs:{description:{story:"Uses a fixed-width trigger, which demonstrates ellipsis when the label content is too long. The popover content uses minimum width equal to the trigger width, so it can grow when options are wider. Open the dropdown to see it expand for long labels."},source:{code:xe,language:"tsx"}}}},m={render:()=>e.jsx(Y,{}),args:{options:[],value:"",onChange:()=>{}},tags:["!autodocs"],parameters:{docs:{source:{code:ne,language:"tsx"}}}};var g,v,x,f,C;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    options,
    value: '',
    placeholder: 'Select framework...',
    onChange: () => {}
  }
}`,...(x=(v=n.parameters)==null?void 0:v.docs)==null?void 0:x.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(C=(f=n.parameters)==null?void 0:f.docs)==null?void 0:C.description}}};var y,S,w,N,V;u.parameters={...u.parameters,docs:{...(y=u.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: args => <ComboboxDefault {...args} />,
  args: {
    options,
    value: '',
    placeholder: 'Select framework...',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault,
        language: 'tsx'
      }
    }
  }
}`,...(w=(S=u.parameters)==null?void 0:S.docs)==null?void 0:w.source},description:{story:`The default state of the Combobox component.
Shows a searchable dropdown with framework options.`,...(V=(N=u.parameters)==null?void 0:N.docs)==null?void 0:V.description}}};var A,U,P,j,k;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: args => <ComboboxWithValue {...args} />,
  args: {
    options,
    value: 'react',
    placeholder: 'Select framework...',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithValue,
        language: 'tsx'
      }
    }
  }
}`,...(P=(U=i.parameters)==null?void 0:U.docs)==null?void 0:P.source},description:{story:`Combobox with a pre-selected value.
Demonstrates how the component appears with an initial selection.`,...(k=(j=i.parameters)==null?void 0:j.docs)==null?void 0:k.description}}};var M,D,F,T,_;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: args => <ComboboxCustomPlaceholders {...args} />,
  args: {
    options,
    value: '',
    placeholder: 'Choose your framework',
    searchPlaceholder: 'Search frameworks...',
    emptyMessage: 'No frameworks found',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeCustomPlaceholders,
        language: 'tsx'
      }
    }
  }
}`,...(F=(D=c.parameters)==null?void 0:D.docs)==null?void 0:F.source},description:{story:`Combobox with custom placeholder text.
Shows how to customize the placeholder and search text.`,...(_=(T=c.parameters)==null?void 0:T.docs)==null?void 0:_.description}}};var q,W,B;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: args => <ComboboxFiltering {...args} />,
  args: {
    options: filteringOptions,
    value: '',
    onChange: () => {}
  },
  parameters: {
    docs: {
      description: {
        story: 'Default filtering: search matches both the option label and value (case-insensitive substring). The stored value is always the option’s \`value\` (e.g. country code). Try searching by label (“United”) or by value (“US”).'
      },
      source: {
        code: sourceCodeFiltering,
        language: 'tsx'
      }
    }
  }
}`,...(B=(W=p.parameters)==null?void 0:W.docs)==null?void 0:B.source}}};var G,I,R;b.parameters={...b.parameters,docs:{...(G=b.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: args => <ComboboxCustomFilter {...args} />,
  args: {
    options: customFilterOptions,
    value: '',
    onChange: () => {}
  },
  parameters: {
    docs: {
      description: {
        story: 'Custom \`filter\` prop: only show the option when the search exactly matches its value. Type a full country code (e.g. US, CA, GB) to see that single option; leave search empty to see all. Contrast with the default filter, which matches substring anywhere in value or label.'
      },
      source: {
        code: sourceCodeCustomFilter,
        language: 'tsx'
      }
    }
  }
}`,...(R=(I=b.parameters)==null?void 0:I.docs)==null?void 0:R.source}}};var O,E,$,K,L;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: args => <ComboboxMinWidthPopover {...args} />,
  args: {
    options: [],
    value: '',
    onChange: () => {}
  },
  parameters: {
    docs: {
      description: {
        story: 'Uses a fixed-width trigger, which demonstrates ellipsis when the label content is too long. The popover content uses minimum width equal to the trigger width, so it can grow when options are wider. Open the dropdown to see it expand for long labels.'
      },
      source: {
        code: sourceCodeMinWidthPopover,
        language: 'tsx'
      }
    }
  }
}`,...($=(E=d.parameters)==null?void 0:E.docs)==null?void 0:$.source},description:{story:"Uses a fixed-width trigger (demonstrates ellipsis when the label is too long). Popover\nuses `min-w-[--radix-popover-trigger-width]` so it is at least as wide as the trigger\nbut can grow when option labels are longer - the dropdown expands to fit the content.",...(L=(K=d.parameters)==null?void 0:K.docs)==null?void 0:L.description}}};var X,H,z,J,Q;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <ComboboxAnnouncementDebug />,
  args: {
    options: [],
    value: '',
    onChange: () => {}
  },
  tags: ['!autodocs'],
  parameters: {
    docs: {
      source: {
        code: sourceCodeAnnouncementDebug,
        language: 'tsx'
      }
    }
  }
}`,...(z=(H=m.parameters)==null?void 0:H.docs)==null?void 0:z.source},description:{story:`Debug harness (508). Focus the trigger to confirm its accessible name reads
back the field label + the selected value, and watch focus/live-region events
as you open and choose an option. The debug panels are aria-hidden so a
screen reader reads only the Combobox.`,...(Q=(J=m.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};const Ne=["Playground","Default","WithValue","CustomPlaceholders","Filtering","CustomFilter","MinWidthPopover","AnnouncementDebug"],je=Object.freeze(Object.defineProperty({__proto__:null,AnnouncementDebug:m,CustomFilter:b,CustomPlaceholders:c,Default:u,Filtering:p,MinWidthPopover:d,Playground:n,WithValue:i,__namedExportsOrder:Ne,default:ye},Symbol.toStringTag,{value:"Module"}));export{je as C,n as P};

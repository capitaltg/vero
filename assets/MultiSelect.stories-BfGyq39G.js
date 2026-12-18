import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{A as be}from"./A11yDebugHarness-CvY3sIf7.js";import{r}from"./index-B0WjJBI_.js";import{M as o}from"./MultiSelect-ukNiKn6r.js";const fe=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],ie=()=>{const[t,l]=r.useState([]);return e.jsxs(be,{children:[e.jsx(o,{options:fe,placeholder:"Select frameworks...",value:t,onChange:l}),e.jsxs("p",{"aria-hidden":"true",className:"text-sm text-muted-foreground",children:["Selected values:"," ",e.jsx("span",{className:"font-medium",children:t.length>0?t.join(", "):"none"})]})]})};ie.__docgenInfo={description:`Debug harness for the MultiSelect's screen-reader output. Focus the trigger
to confirm its accessible name reads back the field label + the selected
values, and watch focus move across the remove-chip buttons and trigger as
you add and remove selections.`,methods:[],displayName:"MultiSelectAnnouncementDebug"};const xe=`import { A11yDebugHarness } from '@/stories/A11yDebugHarness';
import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

/**
 * Debug harness for the MultiSelect's screen-reader output. Focus the trigger
 * to confirm its accessible name reads back the field label + the selected
 * values, and watch focus move across the remove-chip buttons and trigger as
 * you add and remove selections.
 */
export const MultiSelectAnnouncementDebug = () => {
  const [value, setValue] = useState<string[]>([]);
  return (
    <A11yDebugHarness>
      <MultiSelect
        options={options}
        placeholder="Select frameworks..."
        value={value}
        onChange={setValue}
      />
      {/* aria-hidden so the screen reader only reads the MultiSelect itself. */}
      <p aria-hidden="true" className="text-sm text-muted-foreground">
        Selected values:{' '}
        <span className="font-medium">{value.length > 0 ? value.join(', ') : 'none'}</span>
      </p>
    </A11yDebugHarness>
  );
};
`,ye=[{value:"NZ",label:"New Zealand"},{value:"PG",label:"Papua New Guinea"},{value:"GB",label:"United Kingdom"},{value:"US",label:"United States"},{value:"MX",label:"Mexico"}],Me=(t,l,a)=>{const s=l.toLowerCase().trim();if(s.length===0)return 1;const S=((a==null?void 0:a[0])??"").toLowerCase();return S.startsWith(s)?2:S.split(/\s+/).some(Se=>Se.startsWith(s))?1:0},ce=({value:t=[],...l})=>{const[a,s]=r.useState(t);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{...l,filter:Me,options:ye,placeholder:"Select countries...",searchPlaceholder:"Search country names...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected values: ",a.length>0?a.join(", "):"none"]}),e.jsx("p",{className:"text-sm text-muted-foreground",children:`This example uses a custom filter that matches the start of any word in the label. Try "new": New Zealand comes first, then Papua New Guinea. "ing" finds nothing, though the default filter would find United Kingdom, and codes such as "us" aren't searched.`})]})};ce.__docgenInfo={description:"",methods:[],displayName:"MultiSelectCustomFilter",props:{value:{defaultValue:{value:"[]",computed:!1},required:!1}}};const we=`import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: 'NZ', label: 'New Zealand' },
  { value: 'PG', label: 'Papua New Guinea' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'US', label: 'United States' },
  { value: 'MX', label: 'Mexico' },
];

/**
 * Matches the start of any word in the label, ignoring case, and lists labels that start
 * with the search first. The value isn't searched. \`keywords\` holds the option's label.
 */
const filterByWordStart = (_value: string, search: string, keywords?: string[]) => {
  const s = search.toLowerCase().trim();
  if (s.length === 0) return 1;
  const label = (keywords?.[0] ?? '').toLowerCase();
  if (label.startsWith(s)) return 2;
  return label.split(/\\s+/).some(word => word.startsWith(s)) ? 1 : 0;
};

export const MultiSelectCustomFilter = ({
  value: initialValue = [],
  ...args
}: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>(initialValue);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        filter={filterByWordStart}
        options={options}
        placeholder="Select countries..."
        searchPlaceholder="Search country names..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
      <p className="text-sm text-muted-foreground">
        This example uses a custom filter that matches the start of any word in the label. Try
        &quot;new&quot;: New Zealand comes first, then Papua New Guinea. &quot;ing&quot; finds
        nothing, though the default filter would find United Kingdom, and codes such as
        &quot;us&quot; aren&apos;t searched.
      </p>
    </div>
  );
};
`,Ce=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],de=({value:t=[],...l})=>{const[a,s]=r.useState(t);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{...l,emptyMessage:"No frameworks found",options:Ce,placeholder:"Choose your frameworks",searchPlaceholder:"Search frameworks...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected values: ",a.length>0?a.join(", "):"none"]})]})};de.__docgenInfo={description:"",methods:[],displayName:"MultiSelectCustomPlaceholders",props:{value:{defaultValue:{value:"[]",computed:!1},required:!1}}};const Ne=`import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

export const MultiSelectCustomPlaceholders = ({
  value: initialValue = [],
  ...args
}: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>(initialValue);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        emptyMessage="No frameworks found"
        options={options}
        placeholder="Choose your frameworks"
        searchPlaceholder="Search frameworks..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
    </div>
  );
};
`,je=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],pe=({value:t=[],...l})=>{const[a,s]=r.useState(t);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{...l,options:je,placeholder:"Select frameworks...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected values: ",a.length>0?a.join(", "):"none"]})]})};pe.__docgenInfo={description:"",methods:[],displayName:"MultiSelectDefault",props:{value:{defaultValue:{value:"[]",computed:!1},required:!1}}};const Pe=`import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

export const MultiSelectDefault = ({
  value: initialValue = [],
  ...args
}: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>(initialValue);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        options={options}
        placeholder="Select frameworks..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
    </div>
  );
};
`,Ve=[{value:"US",label:"United States"},{value:"CA",label:"Canada"},{value:"GB",label:"United Kingdom"},{value:"MX",label:"Mexico"},{value:"AU",label:"Australia"}],me=({value:t=[],...l})=>{const[a,s]=r.useState(t);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{...l,options:Ve,placeholder:"Select countries...",searchPlaceholder:"Search by name or code...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected values: ",a.length>0?a.join(", "):"none"]}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:[`Try searching by label (e.g. "united") or by value (e.g. "gb"). The stored values are always the options' `,e.jsx("code",{children:"value"}),"s (e.g. US, GB)."]})]})};me.__docgenInfo={description:"",methods:[],displayName:"MultiSelectFiltering",props:{value:{defaultValue:{value:"[]",computed:!1},required:!1}}};const Ae=`import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'MX', label: 'Mexico' },
  { value: 'AU', label: 'Australia' },
];

export const MultiSelectFiltering = ({
  value: initialValue = [],
  ...args
}: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>(initialValue);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        options={options}
        placeholder="Select countries..."
        searchPlaceholder="Search by name or code..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
      <p className="text-sm text-muted-foreground">
        Try searching by label (e.g. &quot;united&quot;) or by value (e.g. &quot;gb&quot;). The
        stored values are always the options&apos; <code>value</code>s (e.g. US, GB).
      </p>
    </div>
  );
};
`,ke=[{value:"1",label:"Short"},{value:"2",label:"A much longer option label that would overflow"},{value:"3",label:"Another very long label to demonstrate min-width behavior"},{value:"4",label:"Medium length"}],he=t=>{const[l,a]=r.useState([]);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{...t,className:"w-[30rem]",options:ke,placeholder:"Select...",popoverClassName:"min-w-[50rem]",value:l,onChange:a}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected values: ",l.length>0?l.join(", "):"none"]})]})};he.__docgenInfo={description:"",methods:[],displayName:"MultiSelectMinWidthPopover"};const We=`import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: '1', label: 'Short' },
  { value: '2', label: 'A much longer option label that would overflow' },
  { value: '3', label: 'Another very long label to demonstrate min-width behavior' },
  { value: '4', label: 'Medium length' },
];

export const MultiSelectMinWidthPopover = (args: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>([]);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        className="w-[30rem]"
        options={options}
        placeholder="Select..."
        popoverClassName="min-w-[50rem]"
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
    </div>
  );
};
`,Ue=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"},{value:"next",label:"Next.js"},{value:"nuxt",label:"Nuxt.js"},{value:"gatsby",label:"Gatsby"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"}],ge=({value:t=[],...l})=>{const[a,s]=r.useState(t);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{...l,options:Ue,placeholder:"Select frameworks...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected values: ",a.length>0?a.join(", "):"none"]})]})};ge.__docgenInfo={description:"",methods:[],displayName:"MultiSelectWithManyOptions",props:{value:{defaultValue:{value:"[]",computed:!1},required:!1}}};const De=`import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt.js' },
  { value: 'gatsby', label: 'Gatsby' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
];

export const MultiSelectWithManyOptions = ({
  value: initialValue = [],
  ...args
}: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>(initialValue);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        options={options}
        placeholder="Select frameworks..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
    </div>
  );
};
`,_e=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],ve=({value:t=["react","vue"],...l})=>{const[a,s]=r.useState(t);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(o,{...l,options:_e,placeholder:"Select frameworks...",value:a,onChange:s}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected values: ",a.length>0?a.join(", "):"none"]})]})};ve.__docgenInfo={description:"",methods:[],displayName:"MultiSelectWithSelection",props:{value:{defaultValue:{value:"['react', 'vue']",computed:!1},required:!1}}};const Fe=`import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
];

export const MultiSelectWithSelection = ({
  value: initialValue = ['react', 'vue'],
  ...args
}: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>(initialValue);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        options={options}
        placeholder="Select frameworks..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
    </div>
  );
};
`,Te={title:"Inputs & Forms/MultiSelect",component:o,parameters:{},argTypes:{placeholder:{control:"text",table:{type:{summary:"string"}}},searchPlaceholder:{control:"text",table:{type:{summary:"string"}}},emptyMessage:{control:"text",table:{type:{summary:"string"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},filter:{table:{type:{summary:"(value: string, search: string, keywords?: string[]) => number"}}},className:{type:"string"},listClassName:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},v=[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"angular",label:"Angular"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}],n={args:{options:v,value:[],onChange:()=>{},placeholder:"Select frameworks..."}},u={render:t=>e.jsx(pe,{...t}),args:{options:v,value:[],onChange:()=>{},placeholder:"Select frameworks..."},parameters:{docs:{source:{code:Pe,language:"tsx"}}}},i={render:t=>e.jsx(ve,{...t}),args:{options:v,value:["react","vue"],onChange:()=>{},placeholder:"Select frameworks..."},parameters:{docs:{source:{code:Fe,language:"tsx"}}}},c={render:t=>e.jsx(de,{...t}),args:{options:v,value:[],onChange:()=>{},placeholder:"Choose your frameworks",searchPlaceholder:"Search frameworks...",emptyMessage:"No frameworks found"},parameters:{docs:{source:{code:Ne,language:"tsx"}}}},qe=[{value:"US",label:"United States"},{value:"CA",label:"Canada"},{value:"GB",label:"United Kingdom"},{value:"MX",label:"Mexico"},{value:"AU",label:"Australia"}],d={render:t=>e.jsx(me,{...t}),args:{options:qe,value:[],onChange:()=>{}},parameters:{docs:{source:{code:Ae,language:"tsx"}}}},p={render:t=>e.jsx(ce,{...t}),args:{options:[],value:[],onChange:()=>{}},parameters:{docs:{source:{code:we,language:"tsx"}}}},m={render:t=>e.jsx(ge,{...t}),args:{options:[...v,{value:"next",label:"Next.js"},{value:"nuxt",label:"Nuxt.js"},{value:"gatsby",label:"Gatsby"},{value:"remix",label:"Remix"},{value:"astro",label:"Astro"}],value:[],onChange:()=>{},placeholder:"Select frameworks..."},parameters:{docs:{source:{code:De,language:"tsx"}}}},h={render:t=>e.jsx(he,{...t}),args:{options:[],value:[],onChange:()=>{}},parameters:{docs:{description:{story:"Uses a fixed-width trigger, which demonstrates ellipsis when the label content is too long. The popover content uses popoverClassName to set a minimum width, so it can grow when options are wider. Open the dropdown to see it expand for long labels."},source:{code:We,language:"tsx"}}}},g={render:()=>e.jsx(ie,{}),args:{options:[],value:[],onChange:()=>{}},tags:["!autodocs"],parameters:{docs:{source:{code:xe,language:"tsx"}}}};var b,f,x,y,M;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    options,
    value: [],
    onChange: () => {},
    placeholder: 'Select frameworks...'
  }
}`,...(x=(f=n.parameters)==null?void 0:f.docs)==null?void 0:x.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(M=(y=n.parameters)==null?void 0:y.docs)==null?void 0:M.description}}};var w,C,N,j,P;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <MultiSelectDefault {...args} />,
  args: {
    options,
    value: [],
    onChange: () => {},
    placeholder: 'Select frameworks...'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault,
        language: 'tsx'
      }
    }
  }
}`,...(N=(C=u.parameters)==null?void 0:C.docs)==null?void 0:N.source},description:{story:`The default state of the MultiSelect component.
Shows a searchable dropdown that allows multiple selections from a list of frameworks.`,...(P=(j=u.parameters)==null?void 0:j.docs)==null?void 0:P.description}}};var V,A,k,W,U;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: args => <MultiSelectWithSelection {...args} />,
  args: {
    options,
    value: ['react', 'vue'],
    onChange: () => {},
    placeholder: 'Select frameworks...'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithSelection,
        language: 'tsx'
      }
    }
  }
}`,...(k=(A=i.parameters)==null?void 0:A.docs)==null?void 0:k.source},description:{story:`MultiSelect with pre-selected values.
Demonstrates how the component appears with multiple items already selected.`,...(U=(W=i.parameters)==null?void 0:W.docs)==null?void 0:U.description}}};var D,_,F,T,q;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: args => <MultiSelectCustomPlaceholders {...args} />,
  args: {
    options,
    value: [],
    onChange: () => {},
    placeholder: 'Choose your frameworks',
    searchPlaceholder: 'Search frameworks...',
    emptyMessage: 'No frameworks found'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeCustomPlaceholders,
        language: 'tsx'
      }
    }
  }
}`,...(F=(_=c.parameters)==null?void 0:_.docs)==null?void 0:F.source},description:{story:`MultiSelect with custom placeholder text.
Shows how to customize the placeholder and search text for better user guidance.`,...(q=(T=c.parameters)==null?void 0:T.docs)==null?void 0:q.description}}};var G,R,O,B,I;d.parameters={...d.parameters,docs:{...(G=d.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: args => <MultiSelectFiltering {...args} />,
  args: {
    options: filteringOptions,
    value: [],
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeFiltering,
        language: 'tsx'
      }
    }
  }
}`,...(O=(R=d.parameters)==null?void 0:R.docs)==null?void 0:O.source},description:{story:`The search matches each option's label and value, ignoring case. Try "united" to find
United States and United Kingdom by label, or "gb" to find United Kingdom by value.`,...(I=(B=d.parameters)==null?void 0:B.docs)==null?void 0:I.description}}};var K,$,Z,H,X;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: args => <MultiSelectCustomFilter {...args} />,
  args: {
    options: [],
    value: [],
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeCustomFilter,
        language: 'tsx'
      }
    }
  }
}`,...(Z=($=p.parameters)==null?void 0:$.docs)==null?void 0:Z.source},description:{story:'A custom `filter` that matches the start of any word in the label and lists labels that\nstart with the search first. Try "new": New Zealand comes first, then Papua New Guinea.\nThe filter gets the option\'s label in `keywords`.',...(X=(H=p.parameters)==null?void 0:H.docs)==null?void 0:X.description}}};var E,L,z,J,Q;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: args => <MultiSelectWithManyOptions {...args} />,
  args: {
    options: [...options, {
      value: 'next',
      label: 'Next.js'
    }, {
      value: 'nuxt',
      label: 'Nuxt.js'
    }, {
      value: 'gatsby',
      label: 'Gatsby'
    }, {
      value: 'remix',
      label: 'Remix'
    }, {
      value: 'astro',
      label: 'Astro'
    }],
    value: [],
    onChange: () => {},
    placeholder: 'Select frameworks...'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithManyOptions,
        language: 'tsx'
      }
    }
  }
}`,...(z=(L=m.parameters)==null?void 0:L.docs)==null?void 0:z.source},description:{story:`MultiSelect with an extended list of options.
Demonstrates how the component handles a larger set of choices with scrolling.`,...(Q=(J=m.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var Y,ee,te,ae,le;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: args => <MultiSelectMinWidthPopover {...args} />,
  args: {
    options: [],
    value: [],
    onChange: () => {}
  },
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
}`,...(te=(ee=h.parameters)==null?void 0:ee.docs)==null?void 0:te.source},description:{story:"Uses a fixed-width trigger (demonstrates ellipsis when the label is too long). Popover\nuses `popoverClassName` so it can be wider than the trigger - the dropdown expands to\nfit long option labels.",...(le=(ae=h.parameters)==null?void 0:ae.docs)==null?void 0:le.description}}};var se,oe,re,ne,ue;g.parameters={...g.parameters,docs:{...(se=g.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => <MultiSelectAnnouncementDebug />,
  args: {
    options: [],
    value: [],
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
}`,...(re=(oe=g.parameters)==null?void 0:oe.docs)==null?void 0:re.source},description:{story:`Debug harness (508). Focus the trigger to confirm its accessible name reads
back the field label + the selected values, and watch focus move across the
remove-chip buttons and trigger as you add and remove selections. The debug
panels are aria-hidden so a screen reader reads only the MultiSelect.`,...(ue=(ne=g.parameters)==null?void 0:ne.docs)==null?void 0:ue.description}}};const Ge=["Playground","Default","WithSelection","CustomPlaceholders","Filtering","CustomFilter","WithManyOptions","MinWidthPopover","AnnouncementDebug"],Ke=Object.freeze(Object.defineProperty({__proto__:null,AnnouncementDebug:g,CustomFilter:p,CustomPlaceholders:c,Default:u,Filtering:d,MinWidthPopover:h,Playground:n,WithManyOptions:m,WithSelection:i,__namedExportsOrder:Ge,default:Te},Symbol.toStringTag,{value:"Module"}));export{Ke as M,n as P};

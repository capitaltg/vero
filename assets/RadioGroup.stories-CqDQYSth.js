import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{r as a}from"./index-B0WjJBI_.js";import{R as n}from"./RadioGroup-MA9hYswM.js";import{R as S}from"./Radio-CJLaGCCZ.js";import{B as ho}from"./Button-KpNYx_KJ.js";const go=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],Qe=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:go,orientation:"horizontal",value:o,variant:"button",onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};Qe.__docgenInfo={description:"",methods:[],displayName:"RadioGroupButton"};const fo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

export const RadioGroupButton = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup
        options={defaultOptions}
        orientation="horizontal"
        value={value}
        variant="button"
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,xo=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],Xe=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:xo,orientation:"vertical",value:o,variant:"button",onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};Xe.__docgenInfo={description:"",methods:[],displayName:"RadioGroupButtonVertical"};const bo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

export const RadioGroupButtonVertical = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup
        options={defaultOptions}
        orientation="vertical"
        value={value}
        variant="button"
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,Ro=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],Ze=()=>{const[o,t]=a.useState("option2");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:Ro,value:o,variant:"button",onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};Ze.__docgenInfo={description:"",methods:[],displayName:"RadioGroupButtonWithSelection"};const yo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

export const RadioGroupButtonWithSelection = () => {
  const [value, setValue] = useState('option2');
  return (
    <div className="space-y-4">
      <RadioGroup options={defaultOptions} value={value} variant="button" onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,So=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],eo=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:So,value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};eo.__docgenInfo={description:"",methods:[],displayName:"RadioGroupDefault"};const Oo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

export const RadioGroupDefault = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup options={defaultOptions} value={value} onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,Co=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],oo=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:Co,orientation:"horizontal",value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};oo.__docgenInfo={description:"",methods:[],displayName:"RadioGroupHorizontal"};const Go=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

export const RadioGroupHorizontal = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup
        options={defaultOptions}
        orientation="horizontal"
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,No=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"},{value:"option4",label:"Option 4"}],to=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{columns:1,options:No,value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};to.__docgenInfo={description:"",methods:[],displayName:"RadioGroupSingleColumn"};const jo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export const RadioGroupSingleColumn = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup columns={1} options={options} value={value} onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,Vo=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"},{value:"option4",label:"Option 4"}],ao=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{columns:3,options:Vo,value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};ao.__docgenInfo={description:"",methods:[],displayName:"RadioGroupThreeColumns"};const Wo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

export const RadioGroupThreeColumns = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup columns={3} options={options} value={value} onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,wo=[{value:"startup",label:"Startup",description:"Perfect for new businesses and small teams"},{value:"business",label:"Business",description:"For medium-sized businesses and growing teams"},{value:"enterprise",label:"Enterprise",description:"For large organizations and enterprise teams"}],no=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:wo,value:o,variant:"tile",onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};no.__docgenInfo={description:"",methods:[],displayName:"RadioGroupTile"};const To=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const tileOptions = [
  {
    value: 'startup',
    label: 'Startup',
    description: 'Perfect for new businesses and small teams',
  },
  {
    value: 'business',
    label: 'Business',
    description: 'For medium-sized businesses and growing teams',
  },
  {
    value: 'enterprise',
    label: 'Enterprise',
    description: 'For large organizations and enterprise teams',
  },
];

export const RadioGroupTile = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup options={tileOptions} value={value} variant="tile" onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,Do=[{value:"startup",label:"Startup",description:"Perfect for new businesses and small teams"},{value:"business",label:"Business",description:"For medium-sized businesses and growing teams"},{value:"enterprise",label:"Enterprise",description:"For large organizations and enterprise teams"}],so=()=>{const[o,t]=a.useState("business");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:Do,value:o,variant:"tile",onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};so.__docgenInfo={description:"",methods:[],displayName:"RadioGroupTileWithSelection"};const Bo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const tileOptions = [
  {
    value: 'startup',
    label: 'Startup',
    description: 'Perfect for new businesses and small teams',
  },
  {
    value: 'business',
    label: 'Business',
    description: 'For medium-sized businesses and growing teams',
  },
  {
    value: 'enterprise',
    label: 'Enterprise',
    description: 'For large organizations and enterprise teams',
  },
];

export const RadioGroupTileWithSelection = () => {
  const [value, setValue] = useState('business');
  return (
    <div className="space-y-4">
      <RadioGroup options={tileOptions} value={value} variant="tile" onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,_o=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],io=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:_o,orientation:"vertical",value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};io.__docgenInfo={description:"",methods:[],displayName:"RadioGroupVertical"};const zo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

export const RadioGroupVertical = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup
        options={defaultOptions}
        orientation="vertical"
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,ro=()=>{const[o,t]=a.useState("yes");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{value:o,onChange:t,children:e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsx(S,{id:"children-yes",label:"Yes",value:"yes"}),e.jsx(S,{id:"children-no",label:"No",value:"no"})]})}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected: ",o]})]})};ro.__docgenInfo={description:"",methods:[],displayName:"RadioGroupWithChildren"};const Io=`import { useState } from 'react';
import { Radio } from '../../Radio';
import { RadioGroup } from '../src/RadioGroup';

export const RadioGroupWithChildren = () => {
  const [value, setValue] = useState('yes');

  return (
    <div className="space-y-4">
      <RadioGroup value={value} onChange={setValue}>
        <div className="flex flex-col gap-2">
          <Radio id="children-yes" label="Yes" value="yes" />
          <Radio id="children-no" label="No" value="no" />
        </div>
      </RadioGroup>
      <p className="text-sm text-muted-foreground">Selected: {value}</p>
    </div>
  );
};
`,lo=()=>{const[o,t]=a.useState("yes"),O=a.useRef(null),vo=()=>{var C;(C=O.current)==null||C.focus()};return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{value:o,onChange:t,children:e.jsxs("div",{className:"flex flex-col gap-2",children:[e.jsx(S,{ref:O,id:"ref-yes",label:"Yes",value:"yes"}),e.jsx(S,{id:"ref-no",label:"No",value:"no"})]})}),e.jsx(ho,{size:"sm",type:"button",variant:"primary",onClick:vo,children:"Focus first radio"}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected: ",o]})]})};lo.__docgenInfo={description:"",methods:[],displayName:"RadioGroupWithChildrenRef"};const Fo=`import { Button } from '@/components/Button';
import { type ComponentRef, useRef, useState } from 'react';
import { Radio } from '../../Radio';
import { RadioGroup } from '../src/RadioGroup';

export const RadioGroupWithChildrenRef = () => {
  const [value, setValue] = useState('yes');
  const firstRadioRef = useRef<ComponentRef<typeof Radio>>(null);

  const focusFirstRadio = () => {
    firstRadioRef.current?.focus();
  };

  return (
    <div className="space-y-4">
      <RadioGroup value={value} onChange={setValue}>
        <div className="flex flex-col gap-2">
          <Radio ref={firstRadioRef} id="ref-yes" label="Yes" value="yes" />
          <Radio id="ref-no" label="No" value="no" />
        </div>
      </RadioGroup>
      <Button size="sm" type="button" variant="primary" onClick={focusFirstRadio}>
        Focus first radio
      </Button>
      <p className="text-sm text-muted-foreground">Selected: {value}</p>
    </div>
  );
};
`,Eo=[{value:"option1",label:"Option 1",description:"This is a description for option 1 that provides additional context."},{value:"option2",label:"Option 2",description:"This is a description for option 2 that provides additional context."},{value:"option3",label:"Option 3",description:"This is a description for option 3 that provides additional context."}],uo=()=>{const[o,t]=a.useState("");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:Eo,value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};uo.__docgenInfo={description:"",methods:[],displayName:"RadioGroupWithDescription"};const qo=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const optionsWithDescription = [
  {
    value: 'option1',
    label: 'Option 1',
    description: 'This is a description for option 1 that provides additional context.',
  },
  {
    value: 'option2',
    label: 'Option 2',
    description: 'This is a description for option 2 that provides additional context.',
  },
  {
    value: 'option3',
    label: 'Option 3',
    description: 'This is a description for option 3 that provides additional context.',
  },
];

export const RadioGroupWithDescription = () => {
  const [value, setValue] = useState('');
  return (
    <div className="space-y-4">
      <RadioGroup options={optionsWithDescription} value={value} onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,Po=[{value:"standard",label:"Standard",description:"5 to 7 business days"},{value:"overnight",label:"Overnight",description:"Not available for this address",isDisabled:!0},{value:"express",label:"Express",description:"2 business days"}],po=()=>{const[o,t]=a.useState("standard");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{"aria-label":"Shipping speed",options:Po,value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o]})]})};po.__docgenInfo={description:"",methods:[],displayName:"RadioGroupWithDisabledOption"};const $o=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const shippingOptions = [
  { value: 'standard', label: 'Standard', description: '5 to 7 business days' },
  {
    value: 'overnight',
    label: 'Overnight',
    description: 'Not available for this address',
    isDisabled: true,
  },
  { value: 'express', label: 'Express', description: '2 business days' },
];

export const RadioGroupWithDisabledOption = () => {
  const [value, setValue] = useState('standard');
  return (
    <div className="space-y-4">
      <RadioGroup
        aria-label="Shipping speed"
        options={shippingOptions}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value}</p>
    </div>
  );
};
`,Ho=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],co=()=>{const[o,t]=a.useState("option2");return e.jsxs("div",{className:"space-y-4",children:[e.jsx(n,{options:Ho,value:o,onChange:t}),e.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected value: ",o||"none"]})]})};co.__docgenInfo={description:"",methods:[],displayName:"RadioGroupWithSelection"};const ko=`import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

export const RadioGroupWithSelection = () => {
  const [value, setValue] = useState('option2');
  return (
    <div className="space-y-4">
      <RadioGroup options={defaultOptions} value={value} onChange={setValue} />
      <p className="text-sm text-muted-foreground">Selected value: {value || 'none'}</p>
    </div>
  );
};
`,Yo={title:"Inputs & Forms/RadioGroup",component:n,parameters:{docs:{description:{component:"RadioGroup lets users choose a single option from a list. Use it for mutually exclusive choices (e.g. payment method, shipping speed).\n\n**Two usage patterns:**\n- **Options:** Pass an `options` array; RadioGroup renders Radio items and applies layout (default, tile, or button variant, columns, orientation).\n- **Children:** Pass **Radio** components as `children` when you need custom layout or structure; wrap them in RadioGroup so they receive the correct context.\n\nWhen multiple RadioGroups appear on the same page with overlapping option values, give each group a unique `id` so input IDs stay unique (each radio input ID becomes `{id}-{option.value}`). You can override the input ID for a single option by passing an optional `id` on that option."}}},argTypes:{id:{control:"text",table:{type:{summary:"string"}}},value:{control:"text",type:{name:"string",required:!1}},onChange:{type:{name:"function",required:!0},action:"selection changed"},options:{control:"object",type:{name:"array",value:{name:"object",value:{}},required:!0}},orientation:{control:"radio",options:["horizontal","vertical"],type:{name:"string",required:!1},table:{type:{summary:"horizontal | vertical"}}},variant:{control:"radio",options:["default","tile","button"],type:{name:"string",required:!1},table:{type:{summary:"default | tile | button"}}},columns:{control:"radio",options:[1,2,3,4],type:{name:"number",required:!1}},isDisabled:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"},defaultValue:{summary:"false"}}},required:{control:"boolean",table:{type:{summary:"boolean"}}}}},s=[{value:"option1",label:"Option 1"},{value:"option2",label:"Option 2"},{value:"option3",label:"Option 3"}],mo=[{value:"startup",label:"Startup",description:"Perfect for new businesses and small teams"},{value:"business",label:"Business",description:"For medium-sized businesses and growing teams"},{value:"enterprise",label:"Enterprise",description:"For large organizations and enterprise teams"}],i={args:{options:s,value:"",onChange:()=>{}}},r={render:()=>e.jsx(eo,{}),args:{options:s,value:"",onChange:()=>{}},parameters:{docs:{source:{code:Oo,language:"tsx"}}}},l={render:()=>e.jsx(co,{}),args:{options:s,value:"option2",onChange:()=>{}},parameters:{docs:{source:{code:ko,language:"tsx"}}}},u={render:()=>e.jsx(oo,{}),args:{options:s,value:"",onChange:()=>{},orientation:"horizontal"},parameters:{docs:{source:{code:Go,language:"tsx"}}}},p={render:()=>e.jsx(io,{}),args:{options:s,value:"",onChange:()=>{},orientation:"vertical"},parameters:{docs:{source:{code:zo,language:"tsx"}}}},d={render:()=>e.jsx(no,{}),args:{options:mo,value:"",onChange:()=>{},variant:"tile"},parameters:{docs:{source:{code:To,language:"tsx"}}}},c={render:()=>e.jsx(so,{}),args:{options:mo,value:"business",onChange:()=>{},variant:"tile"},parameters:{docs:{source:{code:Bo,language:"tsx"}}}},m={render:()=>e.jsx(Qe,{}),args:{options:s,value:"",onChange:()=>{},variant:"button",orientation:"horizontal"},parameters:{docs:{source:{code:fo,language:"tsx"}}}},v={render:()=>e.jsx(Xe,{}),args:{options:s,value:"",onChange:()=>{},variant:"button",orientation:"vertical"},parameters:{docs:{source:{code:bo,language:"tsx"}}}},h={render:()=>e.jsx(Ze,{}),args:{options:s,value:"option2",onChange:()=>{},variant:"button"},parameters:{docs:{source:{code:yo,language:"tsx"}}}},g={render:()=>e.jsx(to,{}),args:{options:s,columns:1,value:"",onChange:()=>{}},parameters:{docs:{source:{code:jo,language:"tsx"}}}},f={render:()=>e.jsx(ao,{}),args:{options:s,columns:3,value:"",onChange:()=>{}},parameters:{docs:{source:{code:Wo,language:"tsx"}}}},x={render:()=>e.jsx(ro,{}),args:{value:"yes",onChange:()=>{},children:void 0},parameters:{docs:{source:{code:Io,language:"tsx"}}}},b={render:()=>e.jsx(lo,{}),args:{value:"yes",onChange:()=>{},children:void 0},parameters:{docs:{source:{code:Fo,language:"tsx"}}}},R={render:()=>e.jsx(uo,{}),args:{options:[{value:"option1",label:"Option 1",description:"This is a description for option 1 that provides additional context."},{value:"option2",label:"Option 2",description:"This is a description for option 2 that provides additional context."},{value:"option3",label:"Option 3",description:"This is a description for option 3 that provides additional context."}],value:"",onChange:()=>{}},parameters:{docs:{source:{code:qo,language:"tsx"}}}},y={render:()=>e.jsx(po,{}),args:{options:[],value:"standard",onChange:()=>{}},parameters:{docs:{source:{code:$o,language:"tsx"}}}};var G,N,j,V,W;i.parameters={...i.parameters,docs:{...(G=i.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {}
  }
}`,...(j=(N=i.parameters)==null?void 0:N.docs)==null?void 0:j.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(W=(V=i.parameters)==null?void 0:V.docs)==null?void 0:W.description}}};var w,T,D,B,_;r.parameters={...r.parameters,docs:{...(w=r.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <RadioGroupDefault />,
  args: {
    options: defaultOptions,
    value: '',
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
}`,...(D=(T=r.parameters)==null?void 0:T.docs)==null?void 0:D.source},description:{story:`The default state of the RadioGroup component.
Shows a basic vertical radio group with no initial selection.`,...(_=(B=r.parameters)==null?void 0:B.docs)==null?void 0:_.description}}};var z,I,F,E,q;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <RadioGroupWithSelection />,
  args: {
    options: defaultOptions,
    value: 'option2',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithSelection,
        language: 'tsx'
      }
    }
  }
}`,...(F=(I=l.parameters)==null?void 0:I.docs)==null?void 0:F.source},description:{story:`RadioGroup with a pre-selected value.
Demonstrates how the group appears with an initial selection.`,...(q=(E=l.parameters)==null?void 0:E.docs)==null?void 0:q.description}}};var P,$,H,k,Y;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => <RadioGroupHorizontal />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    orientation: 'horizontal'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeHorizontal,
        language: 'tsx'
      }
    }
  }
}`,...(H=($=u.parameters)==null?void 0:$.docs)==null?void 0:H.source},description:{story:`RadioGroup with horizontal layout.
Shows radio options arranged in a horizontal line.`,...(Y=(k=u.parameters)==null?void 0:k.docs)==null?void 0:Y.description}}};var A,U,M,J,K;p.parameters={...p.parameters,docs:{...(A=p.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <RadioGroupVertical />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    orientation: 'vertical'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeVertical,
        language: 'tsx'
      }
    }
  }
}`,...(M=(U=p.parameters)==null?void 0:U.docs)==null?void 0:M.source},description:{story:`RadioGroup with vertical layout.
Shows radio options stacked vertically.`,...(K=(J=p.parameters)==null?void 0:J.docs)==null?void 0:K.description}}};var L,Q,X,Z,ee;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <RadioGroupTile />,
  args: {
    options: tileOptions,
    value: '',
    onChange: () => {},
    variant: 'tile'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeTile,
        language: 'tsx'
      }
    }
  }
}`,...(X=(Q=d.parameters)==null?void 0:Q.docs)==null?void 0:X.source},description:{story:`RadioGroup with tile variant.
Shows radio options as larger tiles with descriptions.`,...(ee=(Z=d.parameters)==null?void 0:Z.docs)==null?void 0:ee.description}}};var oe,te,ae,ne,se;c.parameters={...c.parameters,docs:{...(oe=c.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <RadioGroupTileWithSelection />,
  args: {
    options: tileOptions,
    value: 'business',
    onChange: () => {},
    variant: 'tile'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeTileWithSelection,
        language: 'tsx'
      }
    }
  }
}`,...(ae=(te=c.parameters)==null?void 0:te.docs)==null?void 0:ae.source},description:{story:`Tile variant RadioGroup with a pre-selected value.
Demonstrates how tile radio options appear with an initial selection.`,...(se=(ne=c.parameters)==null?void 0:ne.docs)==null?void 0:se.description}}};var ie,re,le,ue,pe;m.parameters={...m.parameters,docs:{...(ie=m.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <RadioGroupButton />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    variant: 'button',
    orientation: 'horizontal'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeButton,
        language: 'tsx'
      }
    }
  }
}`,...(le=(re=m.parameters)==null?void 0:re.docs)==null?void 0:le.source},description:{story:`RadioGroup with button variant.
Shows radio options styled as buttons.`,...(pe=(ue=m.parameters)==null?void 0:ue.docs)==null?void 0:pe.description}}};var de,ce,me,ve,he;v.parameters={...v.parameters,docs:{...(de=v.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <RadioGroupButtonVertical />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    variant: 'button',
    orientation: 'vertical'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeButtonVertical,
        language: 'tsx'
      }
    }
  }
}`,...(me=(ce=v.parameters)==null?void 0:ce.docs)==null?void 0:me.source},description:{story:`Button variant RadioGroup with vertical layout.
Shows radio options styled as buttons arranged vertically.`,...(he=(ve=v.parameters)==null?void 0:ve.docs)==null?void 0:he.description}}};var ge,fe,xe,be,Re;h.parameters={...h.parameters,docs:{...(ge=h.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  render: () => <RadioGroupButtonWithSelection />,
  args: {
    options: defaultOptions,
    value: 'option2',
    onChange: () => {},
    variant: 'button'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeButtonWithSelection,
        language: 'tsx'
      }
    }
  }
}`,...(xe=(fe=h.parameters)==null?void 0:fe.docs)==null?void 0:xe.source},description:{story:`Button variant RadioGroup with a pre-selected value.
Demonstrates how button radio options appear with an initial selection.`,...(Re=(be=h.parameters)==null?void 0:be.docs)==null?void 0:Re.description}}};var ye,Se,Oe,Ce,Ge;g.parameters={...g.parameters,docs:{...(ye=g.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => <RadioGroupSingleColumn />,
  args: {
    options: defaultOptions,
    columns: 1,
    value: '',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeSingleColumn,
        language: 'tsx'
      }
    }
  }
}`,...(Oe=(Se=g.parameters)==null?void 0:Se.docs)==null?void 0:Oe.source},description:{story:`RadioGroup in a single column layout.
Shows radio options stacked vertically in one column.`,...(Ge=(Ce=g.parameters)==null?void 0:Ce.docs)==null?void 0:Ge.description}}};var Ne,je,Ve,We,we;f.parameters={...f.parameters,docs:{...(Ne=f.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  render: () => <RadioGroupThreeColumns />,
  args: {
    options: defaultOptions,
    columns: 3,
    value: '',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeThreeColumns,
        language: 'tsx'
      }
    }
  }
}`,...(Ve=(je=f.parameters)==null?void 0:je.docs)==null?void 0:Ve.source},description:{story:`RadioGroup in a three-column layout.
Demonstrates how radio options can be arranged in multiple columns.`,...(we=(We=f.parameters)==null?void 0:We.docs)==null?void 0:we.description}}};var Te,De,Be,_e,ze;x.parameters={...x.parameters,docs:{...(Te=x.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => <RadioGroupWithChildren />,
  args: {
    value: 'yes',
    onChange: () => {},
    children: undefined // Explicitly add children prop to satisfy required prop
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithChildren,
        language: 'tsx'
      }
    }
  }
}`,...(Be=(De=x.parameters)==null?void 0:De.docs)==null?void 0:Be.source},description:{story:`RadioGroup with Radio components as children.
Use this pattern when you need custom layout or structure instead of the options array.`,...(ze=(_e=x.parameters)==null?void 0:_e.docs)==null?void 0:ze.description}}};var Ie,Fe,Ee,qe,Pe;b.parameters={...b.parameters,docs:{...(Ie=b.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: () => <RadioGroupWithChildrenRef />,
  args: {
    value: 'yes',
    onChange: () => {},
    children: undefined
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithChildrenRef,
        language: 'tsx'
      }
    }
  }
}`,...(Ee=(Fe=b.parameters)==null?void 0:Fe.docs)==null?void 0:Ee.source},description:{story:`RadioGroup with Radio as children and a ref on one radio for focus control.
Demonstrates using a ref to programmatically focus a specific radio (e.g. for accessibility or after validation).`,...(Pe=(qe=b.parameters)==null?void 0:qe.docs)==null?void 0:Pe.description}}};var $e,He,ke,Ye,Ae;R.parameters={...R.parameters,docs:{...($e=R.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  render: () => <RadioGroupWithDescription />,
  args: {
    options: [{
      value: 'option1',
      label: 'Option 1',
      description: 'This is a description for option 1 that provides additional context.'
    }, {
      value: 'option2',
      label: 'Option 2',
      description: 'This is a description for option 2 that provides additional context.'
    }, {
      value: 'option3',
      label: 'Option 3',
      description: 'This is a description for option 3 that provides additional context.'
    }],
    value: '',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithDescription,
        language: 'tsx'
      }
    }
  }
}`,...(ke=(He=R.parameters)==null?void 0:He.docs)==null?void 0:ke.source},description:{story:`RadioGroup with descriptions in default variant.
Shows radio options with descriptions below each label.`,...(Ae=(Ye=R.parameters)==null?void 0:Ye.docs)==null?void 0:Ae.description}}};var Ue,Me,Je,Ke,Le;y.parameters={...y.parameters,docs:{...(Ue=y.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  render: () => <RadioGroupWithDisabledOption />,
  args: {
    options: [],
    value: 'standard',
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithDisabledOption,
        language: 'tsx'
      }
    }
  }
}`,...(Je=(Me=y.parameters)==null?void 0:Me.docs)==null?void 0:Je.source},description:{story:`A group with an option that's unavailable. The disabled option stays focusable and its
description says why. The arrow keys stop on it, so screen readers announce it as unavailable,
without selecting it, and the next arrow press moves on.`,...(Le=(Ke=y.parameters)==null?void 0:Ke.docs)==null?void 0:Le.description}}};const Ao=["Playground","Default","WithSelection","Horizontal","Vertical","Tile","TileWithSelection","Button","ButtonVertical","ButtonWithSelection","SingleColumn","ThreeColumns","WithChildren","WithChildrenAndRef","WithDescription","WithDisabledOption"],Qo=Object.freeze(Object.defineProperty({__proto__:null,Button:m,ButtonVertical:v,ButtonWithSelection:h,Default:r,Horizontal:u,Playground:i,SingleColumn:g,ThreeColumns:f,Tile:d,TileWithSelection:c,Vertical:p,WithChildren:x,WithChildrenAndRef:b,WithDescription:R,WithDisabledOption:y,WithSelection:l,__namedExportsOrder:Ao,default:Yo},Symbol.toStringTag,{value:"Module"}));export{i as P,Qo as R};

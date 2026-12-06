import{j as t}from"./jsx-runtime-DSvmvvsx.js";import{a as y}from"./storybook-DA_ZxuyF.js";import{b as x,f as pe}from"./date-display-BsFjLL7O.js";import{D as r}from"./DatePicker-B7Sj-9Cg.js";import{r as o}from"./index-B0WjJBI_.js";import{s as he}from"./subDays-Bags2243.js";const oe=({placeholder:e="Pick a date",...a})=>{const[n,s]=o.useState(a.value);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:e,value:n,onChange:s,...a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",n?n.toLocaleDateString():"none"]})]})};oe.__docgenInfo={description:"",methods:[],displayName:"DatePickerDefault",props:{placeholder:{defaultValue:{value:"'Pick a date'",computed:!1},required:!1}}};const se=()=>{const[e,a]=o.useState(new Date("2024-03-15"));return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:"Pick a date",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",e?e.toLocaleDateString():"none"]})]})};se.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithValue"};const de=()=>{const[e,a]=o.useState(void 0);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{endMonth:new Date(2025,11),placeholder:"Pick a date",startMonth:new Date(2020,0),value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Navigation is limited to Jan 2020 - Dec 2025, but every day within those months stays selectable. Selected date: ",e?e.toLocaleDateString():"none"]})]})};de.__docgenInfo={description:"Deprecated -- prefer `minDate`/`maxDate`, as shown in the WithMinAndMaxDate\ndemo. `startMonth`/`endMonth` only limit navigation, so every day in January\n2020 and December 2025 below remains selectable.",methods:[],displayName:"DatePickerWithStartAndEndMonth"};const ce=()=>{const[e,a]=o.useState(void 0);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:"Select your birthday",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",e?e.toLocaleDateString():"none"]})]})};ce.__docgenInfo={description:"",methods:[],displayName:"DatePickerCustomPlaceholder"};const ie=()=>{const[e,a]=o.useState(void 0),n=new Date,s=he(n),d=x(n,30);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{maxDate:d,minDate:s,placeholder:"Pick a date",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selectable between ",s.toLocaleDateString()," and ",d.toLocaleDateString(),". Selected date: ",e?e.toLocaleDateString():"none"]})]})};ie.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithMinAndMaxDate"};const le=()=>{const[e,a]=o.useState(void 0),n=new Date,s=[x(n,3),x(n,4)];return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{excludeDates:d=>d.getDay()===0||d.getDay()===6||s.some(g=>g.toDateString()===d.toDateString()),placeholder:"Pick a weekday",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Weekends and two blackout days are disabled. Selected date:"," ",e?e.toLocaleDateString():"none"]})]})};le.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithExcludedDates"};const ue=()=>{const[e,a]=o.useState(new Date(2024,2,14)),[n,s]=o.useState(new Date(2024,2,14)),[d,g]=o.useState(new Date(2024,2,14));return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{displayFormat:"MM/dd/yyyy",value:e,onChange:a}),t.jsx(r,{displayFormat:"EEE, MMM d, yyyy",value:n,onChange:s}),t.jsx(r,{displayFormat:me=>me.toLocaleDateString("de-DE",{dateStyle:"long"}),value:d,onChange:g})]})};ue.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithDisplayFormat"};const De=`import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';
import { DatePickerProps } from '../types';

export const DatePickerDefault = ({
  placeholder = 'Pick a date',
  ...args
}: Partial<DatePickerProps>) => {
  const [value, setValue] = useState<Date | undefined>(args.value);
  return (
    <div className="space-y-4">
      <DatePicker placeholder={placeholder} value={value} onChange={setValue} {...args} />
      <p className="text-sm text-muted-foreground">
        Selected date: {value ? value.toLocaleDateString() : 'none'}
      </p>
    </div>
  );
};
`,ye=`import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

export const DatePickerWithValue = () => {
  const [value, setValue] = useState<Date | undefined>(new Date('2024-03-15'));
  return (
    <div className="space-y-4">
      <DatePicker placeholder="Pick a date" value={value} onChange={setValue} />
      <p className="text-sm text-muted-foreground">
        Selected date: {value ? value.toLocaleDateString() : 'none'}
      </p>
    </div>
  );
};
`,ge=`import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

/**
 * Deprecated -- prefer \`minDate\`/\`maxDate\`, as shown in the WithMinAndMaxDate
 * demo. \`startMonth\`/\`endMonth\` only limit navigation, so every day in January
 * 2020 and December 2025 below remains selectable.
 */
export const DatePickerWithStartAndEndMonth = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  return (
    <div className="space-y-4">
      <DatePicker
        endMonth={new Date(2025, 11)}
        placeholder="Pick a date"
        startMonth={new Date(2020, 0)}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Navigation is limited to Jan 2020 - Dec 2025, but every day within those months stays
        selectable. Selected date: {value ? value.toLocaleDateString() : 'none'}
      </p>
    </div>
  );
};
`,xe=`import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

export const DatePickerCustomPlaceholder = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  return (
    <div className="space-y-4">
      <DatePicker placeholder="Select your birthday" value={value} onChange={setValue} />
      <p className="text-sm text-muted-foreground">
        Selected date: {value ? value.toLocaleDateString() : 'none'}
      </p>
    </div>
  );
};
`,fe=`import { addDays, subDays } from 'date-fns';
import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

export const DatePickerWithMinAndMaxDate = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  const today = new Date();
  const minDate = subDays(today, 7);
  const maxDate = addDays(today, 30);

  return (
    <div className="space-y-4">
      <DatePicker
        maxDate={maxDate}
        minDate={minDate}
        placeholder="Pick a date"
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selectable between {minDate.toLocaleDateString()} and {maxDate.toLocaleDateString()}.
        Selected date: {value ? value.toLocaleDateString() : 'none'}
      </p>
    </div>
  );
};
`,ke=`import { addDays } from 'date-fns';
import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

export const DatePickerWithExcludedDates = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  const today = new Date();
  // A couple of blackout days, plus every weekend.
  const blackout = [addDays(today, 3), addDays(today, 4)];

  return (
    <div className="space-y-4">
      <DatePicker
        excludeDates={date =>
          date.getDay() === 0 ||
          date.getDay() === 6 ||
          blackout.some(d => d.toDateString() === date.toDateString())
        }
        placeholder="Pick a weekday"
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Weekends and two blackout days are disabled. Selected date:{' '}
        {value ? value.toLocaleDateString() : 'none'}
      </p>
    </div>
  );
};
`,ve=`import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

export const DatePickerWithDisplayFormat = () => {
  const [numeric, setNumeric] = useState<Date | undefined>(new Date(2024, 2, 14));
  const [pattern, setPattern] = useState<Date | undefined>(new Date(2024, 2, 14));
  const [formatter, setFormatter] = useState<Date | undefined>(new Date(2024, 2, 14));
  return (
    <div className="space-y-4">
      {/* A numeric date-fns pattern */}
      <DatePicker displayFormat="MM/dd/yyyy" value={numeric} onChange={setNumeric} />
      {/* A date-fns pattern with the day of the week */}
      <DatePicker displayFormat="EEE, MMM d, yyyy" value={pattern} onChange={setPattern} />
      {/* A function, here using Intl for a German date */}
      <DatePicker
        displayFormat={date => date.toLocaleDateString('de-DE', { dateStyle: 'long' })}
        value={formatter}
        onChange={setFormatter}
      />
    </div>
  );
};
`,{useArgs:Pe}=__STORYBOOK_MODULE_PREVIEW_API__,Se={title:"Data & Display/DatePicker",component:r,parameters:{},argTypes:{value:{control:"date",table:{type:{summary:"Date"}}},displayFormat:{control:"text",table:{type:{summary:"string | ((date: Date) => ReactNode)"},defaultValue:{summary:"'LLLL d, y'"}}},placeholder:{control:"text",table:{type:{summary:"string"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},minDate:{control:"date",table:{type:{summary:"Date"}}},maxDate:{control:"date",table:{type:{summary:"Date"}}},excludeDates:{control:!1,table:{type:{summary:"Date[] | ((date: Date) => boolean)"}}},startMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},endMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},className:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},be=e=>a=>{try{return pe(a,e)}catch(n){return n instanceof Error?n.message:String(n)}};function Me(e){const[,a]=Pe();return t.jsx(r,{...e,displayFormat:be(e.displayFormat),endMonth:y(e.endMonth),maxDate:y(e.maxDate),minDate:y(e.minDate),startMonth:y(e.startMonth),value:y(e.value),onChange:n=>a({value:n})})}const c={render:Me,args:{value:void 0,onChange:()=>{},placeholder:"Pick a date"}},i={render:e=>t.jsx(oe,{...e}),args:{value:void 0,onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:De,language:"tsx"}}}},l={render:()=>t.jsx(se,{}),args:{value:new Date("2024-03-15"),onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:ye,language:"tsx"}}}},u={render:()=>t.jsx(de,{}),args:{onChange:()=>{},placeholder:"Pick a date",startMonth:new Date(2020,0),endMonth:new Date(2025,11)},parameters:{docs:{source:{code:ge,language:"tsx"}}}},m={render:()=>t.jsx(ce,{}),args:{value:void 0,onChange:()=>{},placeholder:"Select your birthday"},parameters:{docs:{source:{code:xe,language:"tsx"}}}},p={render:()=>t.jsx(ue,{}),args:{value:new Date(2024,2,14),onChange:()=>{},displayFormat:"MM/dd/yyyy"},parameters:{docs:{source:{code:ve,language:"tsx"}}}},h={render:()=>t.jsx(ie,{}),args:{onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:fe,language:"tsx"}}}},D={render:()=>t.jsx(le,{}),args:{onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:ke,language:"tsx"}}}};var f,k,v,P,S;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: PlaygroundRender,
  args: {
    value: undefined,
    onChange: () => {},
    placeholder: 'Pick a date'
  }
}`,...(v=(k=c.parameters)==null?void 0:k.docs)==null?void 0:v.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(S=(P=c.parameters)==null?void 0:P.docs)==null?void 0:S.description}}};var b,M,w,C,W;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <DatePickerDefault {...args} />,
  args: {
    value: undefined,
    onChange: () => {},
    placeholder: 'Pick a date'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault,
        language: 'tsx'
      }
    }
  }
}`,...(w=(M=i.parameters)==null?void 0:M.docs)==null?void 0:w.source},description:{story:`The default state of the DatePicker component.
Shows the basic date picker with no pre-selected date.`,...(W=(C=i.parameters)==null?void 0:C.docs)==null?void 0:W.description}}};var N,j,E,V,_;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <DatePickerWithValue />,
  args: {
    value: new Date('2024-03-15'),
    onChange: () => {},
    placeholder: 'Pick a date'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithValue,
        language: 'tsx'
      }
    }
  }
}`,...(E=(j=l.parameters)==null?void 0:j.docs)==null?void 0:E.source},description:{story:`DatePicker with a pre-selected date.
Demonstrates how the component appears with an initial date value.`,...(_=(V=l.parameters)==null?void 0:V.docs)==null?void 0:_.description}}};var A,F,L,I,T;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <DatePickerWithStartAndEndMonth />,
  args: {
    onChange: () => {},
    placeholder: 'Pick a date',
    startMonth: new Date(2020, 0),
    endMonth: new Date(2025, 11)
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithStartAndEndMonth,
        language: 'tsx'
      }
    }
  }
}`,...(L=(F=u.parameters)==null?void 0:F.docs)==null?void 0:L.source},description:{story:'**Deprecated -- prefer `minDate`/`maxDate`.**\n\n`startMonth`/`endMonth` limit which months the user can navigate to. They\nwork at month granularity and never blocked selection: every day within the\nboundary months stays selectable, so they cannot express a bound like "no\nearlier than the 15th". They remain honoured, and still take precedence over\nthe months derived from `minDate`/`maxDate`, for the uncommon case of letting\nusers browse a wider range than they can select.',...(T=(I=u.parameters)==null?void 0:I.docs)==null?void 0:T.description}}};var O,R,q,J,z;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <DatePickerCustomPlaceholder />,
  args: {
    value: undefined,
    onChange: () => {},
    placeholder: 'Select your birthday'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeCustomPlaceholder,
        language: 'tsx'
      }
    }
  }
}`,...(q=(R=m.parameters)==null?void 0:R.docs)==null?void 0:q.source},description:{story:`DatePicker with custom placeholder text.
Shows how to customize the placeholder message when no date is selected.`,...(z=(J=m.parameters)==null?void 0:J.docs)==null?void 0:z.description}}};var U,B,G,K,Y;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <DatePickerWithDisplayFormat />,
  args: {
    value: new Date(2024, 2, 14),
    onChange: () => {},
    displayFormat: 'MM/dd/yyyy'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithDisplayFormat,
        language: 'tsx'
      }
    }
  }
}`,...(G=(B=p.parameters)==null?void 0:B.docs)==null?void 0:G.source},description:{story:"Change how the picked date is shown on the button with `displayFormat`: a date-fns\npattern, or a function for anything a pattern can't do, such as another language.\nThe submitted value stays in `yyyy-MM-dd`.",...(Y=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Y.description}}};var H,Q,X,Z,$;h.parameters={...h.parameters,docs:{...(H=h.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => <DatePickerWithMinAndMaxDate />,
  args: {
    onChange: () => {},
    placeholder: 'Pick a date'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithMinAndMaxDate,
        language: 'tsx'
      }
    }
  }
}`,...(X=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:X.source},description:{story:"DatePicker restricted to a specific range of days.\n`minDate` and `maxDate` are inclusive: days outside the window are disabled\nin the calendar and cannot be selected by mouse or keyboard. Navigation is\nlimited to the surrounding months unless `startMonth`/`endMonth` are set\nexplicitly.",...($=(Z=h.parameters)==null?void 0:Z.docs)==null?void 0:$.description}}};var ee,te,ae,ne,re;D.parameters={...D.parameters,docs:{...(ee=D.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <DatePickerWithExcludedDates />,
  args: {
    onChange: () => {},
    placeholder: 'Pick a date'
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithExcludedDates,
        language: 'tsx'
      }
    }
  }
}`,...(ae=(te=D.parameters)==null?void 0:te.docs)==null?void 0:ae.source},description:{story:`DatePicker with individual days excluded.
\`excludeDates\` disables days *inside* the allowed window -- blackout dates,
weekends, holidays -- as either an explicit list or a predicate. It does not
change which months can be navigated to, since exclusions are holes rather
than edges.`,...(re=(ne=D.parameters)==null?void 0:ne.docs)==null?void 0:re.description}}};const we=["Playground","Default","WithValue","WithStartAndEndMonth","CustomPlaceholder","WithDisplayFormat","WithMinAndMaxDate","WithExcludedDates"],_e=Object.freeze(Object.defineProperty({__proto__:null,CustomPlaceholder:m,Default:i,Playground:c,WithDisplayFormat:p,WithExcludedDates:D,WithMinAndMaxDate:h,WithStartAndEndMonth:u,WithValue:l,__namedExportsOrder:we,default:Se},Symbol.toStringTag,{value:"Module"}));export{_e as D,c as P};

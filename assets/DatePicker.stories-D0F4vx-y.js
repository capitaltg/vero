import{j as t}from"./jsx-runtime-DSvmvvsx.js";import{a as f}from"./storybook-Bgs9PuzA.js";import{f as ke}from"./FormValueInput-BLS2-jIx.js";import{D as r}from"./DatePicker-Cl9ydBEb.js";import{r as o}from"./index-B0WjJBI_.js";import{s as ve}from"./subDays-B8KWNmSQ.js";import{b as k}from"./Calendar-CKOGHpd9.js";import{B as Pe}from"./Button-CuNIfHb9.js";import{F as Se}from"./FormItem-vjKPAYQj.js";import{f as be}from"./format-BCCcfMdQ.js";const me=({placeholder:e="Pick a date",...a})=>{const[n,s]=o.useState(a.value);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:e,value:n,onChange:s,...a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",n?n.toLocaleDateString():"none"]})]})};me.__docgenInfo={description:"",methods:[],displayName:"DatePickerDefault",props:{placeholder:{defaultValue:{value:"'Pick a date'",computed:!1},required:!1}}};const pe=()=>{const[e,a]=o.useState(new Date("2024-03-15"));return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:"Pick a date",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",e?e.toLocaleDateString():"none"]})]})};pe.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithValue"};const he=()=>{const[e,a]=o.useState(void 0);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{endMonth:new Date(2025,11),placeholder:"Pick a date",startMonth:new Date(2020,0),value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Navigation is limited to Jan 2020 - Dec 2025, but every day within those months stays selectable. Selected date: ",e?e.toLocaleDateString():"none"]})]})};he.__docgenInfo={description:"Deprecated -- prefer `minDate`/`maxDate`, as shown in the WithMinAndMaxDate\ndemo. `startMonth`/`endMonth` only limit navigation, so every day in January\n2020 and December 2025 below remains selectable.",methods:[],displayName:"DatePickerWithStartAndEndMonth"};const De=()=>{const[e,a]=o.useState(void 0);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:"Select your birthday",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",e?e.toLocaleDateString():"none"]})]})};De.__docgenInfo={description:"",methods:[],displayName:"DatePickerCustomPlaceholder"};const ye=()=>{const[e,a]=o.useState(void 0),n=new Date,s=ve(n),d=k(n,30);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{maxDate:d,minDate:s,placeholder:"Pick a date",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selectable between ",s.toLocaleDateString()," and ",d.toLocaleDateString(),". Selected date: ",e?e.toLocaleDateString():"none"]})]})};ye.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithMinAndMaxDate"};const ge=()=>{const[e,a]=o.useState(void 0),n=new Date,s=[k(n,3),k(n,4)];return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{excludeDates:d=>d.getDay()===0||d.getDay()===6||s.some(i=>i.toDateString()===d.toDateString()),placeholder:"Pick a weekday",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Weekends and two blackout days are disabled. Selected date:"," ",e?e.toLocaleDateString():"none"]})]})};ge.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithExcludedDates"};const xe=()=>{const[e,a]=o.useState(new Date(2024,2,14)),[n,s]=o.useState(new Date(2024,2,14)),[d,i]=o.useState(new Date(2024,2,14));return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{displayFormat:"MM/dd/yyyy",value:e,onChange:a}),t.jsx(r,{displayFormat:"EEE, MMM d, yyyy",value:n,onChange:s}),t.jsx(r,{displayFormat:c=>c.toLocaleDateString("de-DE",{dateStyle:"long"}),value:d,onChange:i})]})};xe.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithDisplayFormat"};const we=`import { useState } from 'react';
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
`,Me=`import { useState } from 'react';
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
`,Ce=`import { useState } from 'react';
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
`,We=`import { useState } from 'react';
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
`,Ne=`import { addDays, subDays } from 'date-fns';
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
`,Ve=`import { addDays } from 'date-fns';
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
`,je=`import { useState } from 'react';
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
`,fe=()=>{const[e,a]=o.useState(void 0),[n,s]=o.useState(),[d,i]=o.useState();return t.jsxs("form",{noValidate:!0,className:"max-w-xs space-y-4",onSubmit:c=>{if(c.preventDefault(),!e){s("Choose an appointment date"),i(void 0);return}i(be(e,"yyyy-MM-dd"))},children:[t.jsx(Se,{isRequired:!0,errorText:n,label:"Appointment date",children:t.jsx(r,{required:!0,id:"appointment-date-validation",name:"appointment",value:e,onChange:c=>{a(c),c&&s(void 0)}})}),t.jsx(Pe,{type:"submit",variant:"primary",children:"Book"}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Booked: ",d??"nothing yet"]})]})};fe.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithValidation"};const Ee=`import { format } from 'date-fns';
import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { DatePicker } from '../src/DatePicker';

export const DatePickerWithValidation = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  const [error, setError] = useState<string>();
  const [booked, setBooked] = useState<string>();

  return (
    <form
      noValidate
      className="max-w-xs space-y-4"
      onSubmit={event => {
        event.preventDefault();
        if (!value) {
          setError('Choose an appointment date');
          setBooked(undefined);
          return;
        }
        setBooked(format(value, 'yyyy-MM-dd'));
      }}
    >
      <FormItem isRequired errorText={error} label="Appointment date">
        <DatePicker
          required
          id="appointment-date-validation"
          name="appointment"
          value={value}
          onChange={date => {
            setValue(date);
            if (date) setError(undefined);
          }}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Book
      </Button>
      <p className="text-sm text-muted-foreground">Booked: {booked ?? 'nothing yet'}</p>
    </form>
  );
};
`,{useArgs:Fe}=__STORYBOOK_MODULE_PREVIEW_API__,_e={title:"Data & Display/DatePicker",component:r,parameters:{},argTypes:{value:{control:"date",table:{type:{summary:"Date"}}},displayFormat:{control:"text",table:{type:{summary:"string | ((date: Date) => ReactNode)"},defaultValue:{summary:"'LLLL d, y'"}}},placeholder:{control:"text",table:{type:{summary:"string"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},minDate:{control:"date",table:{type:{summary:"Date"}}},maxDate:{control:"date",table:{type:{summary:"Date"}}},excludeDates:{control:!1,table:{type:{summary:"Date[] | ((date: Date) => boolean)"}}},startMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},endMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},className:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},Ae=e=>a=>{try{return ke(a,e)}catch(n){return n instanceof Error?n.message:String(n)}};function Le(e){const[,a]=Fe();return t.jsx(r,{...e,displayFormat:Ae(e.displayFormat),endMonth:f(e.endMonth),maxDate:f(e.maxDate),minDate:f(e.minDate),startMonth:f(e.startMonth),value:f(e.value),onChange:n=>a({value:n})})}const l={render:Le,args:{value:void 0,onChange:()=>{},placeholder:"Pick a date"}},u={render:e=>t.jsx(me,{...e}),args:{value:void 0,onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:we,language:"tsx"}}}},m={render:()=>t.jsx(pe,{}),args:{value:new Date("2024-03-15"),onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:Me,language:"tsx"}}}},p={render:()=>t.jsx(he,{}),args:{onChange:()=>{},placeholder:"Pick a date",startMonth:new Date(2020,0),endMonth:new Date(2025,11)},parameters:{docs:{source:{code:Ce,language:"tsx"}}}},h={render:()=>t.jsx(De,{}),args:{value:void 0,onChange:()=>{},placeholder:"Select your birthday"},parameters:{docs:{source:{code:We,language:"tsx"}}}},D={render:()=>t.jsx(xe,{}),args:{value:new Date(2024,2,14),onChange:()=>{},displayFormat:"MM/dd/yyyy"},parameters:{docs:{source:{code:je,language:"tsx"}}}},y={render:()=>t.jsx(ye,{}),args:{onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:Ne,language:"tsx"}}}},g={render:()=>t.jsx(ge,{}),args:{onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:Ve,language:"tsx"}}}},x={render:()=>t.jsx(fe,{}),args:{onChange:()=>{}},parameters:{docs:{source:{code:Ee,language:"tsx"}}}};var v,P,S,b,w;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: PlaygroundRender,
  args: {
    value: undefined,
    onChange: () => {},
    placeholder: 'Pick a date'
  }
}`,...(S=(P=l.parameters)==null?void 0:P.docs)==null?void 0:S.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(w=(b=l.parameters)==null?void 0:b.docs)==null?void 0:w.description}}};var M,C,W,N,V;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(W=(C=u.parameters)==null?void 0:C.docs)==null?void 0:W.source},description:{story:`The default state of the DatePicker component.
Shows the basic date picker with no pre-selected date.`,...(V=(N=u.parameters)==null?void 0:N.docs)==null?void 0:V.description}}};var j,E,F,_,A;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(F=(E=m.parameters)==null?void 0:E.docs)==null?void 0:F.source},description:{story:`DatePicker with a pre-selected date.
Demonstrates how the component appears with an initial date value.`,...(A=(_=m.parameters)==null?void 0:_.docs)==null?void 0:A.description}}};var L,I,B,T,q;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(B=(I=p.parameters)==null?void 0:I.docs)==null?void 0:B.source},description:{story:'**Deprecated -- prefer `minDate`/`maxDate`.**\n\n`startMonth`/`endMonth` limit which months the user can navigate to. They\nwork at month granularity and never blocked selection: every day within the\nboundary months stays selectable, so they cannot express a bound like "no\nearlier than the 15th". They remain honoured, and still take precedence over\nthe months derived from `minDate`/`maxDate`, for the uncommon case of letting\nusers browse a wider range than they can select.',...(q=(T=p.parameters)==null?void 0:T.docs)==null?void 0:q.description}}};var R,O,J,z,U;h.parameters={...h.parameters,docs:{...(R=h.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(J=(O=h.parameters)==null?void 0:O.docs)==null?void 0:J.source},description:{story:`DatePicker with custom placeholder text.
Shows how to customize the placeholder message when no date is selected.`,...(U=(z=h.parameters)==null?void 0:z.docs)==null?void 0:U.description}}};var G,K,Y,H,Q;D.parameters={...D.parameters,docs:{...(G=D.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(Y=(K=D.parameters)==null?void 0:K.docs)==null?void 0:Y.source},description:{story:"Change how the picked date is shown on the button with `displayFormat`: a date-fns\npattern, or a function for anything a pattern can't do, such as another language.\nThe submitted value stays in `yyyy-MM-dd`.",...(Q=(H=D.parameters)==null?void 0:H.docs)==null?void 0:Q.description}}};var X,Z,$,ee,te;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...($=(Z=y.parameters)==null?void 0:Z.docs)==null?void 0:$.source},description:{story:"DatePicker restricted to a specific range of days.\n`minDate` and `maxDate` are inclusive: days outside the window are disabled\nin the calendar and cannot be selected by mouse or keyboard. Navigation is\nlimited to the surrounding months unless `startMonth`/`endMonth` are set\nexplicitly.",...(te=(ee=y.parameters)==null?void 0:ee.docs)==null?void 0:te.description}}};var ae,ne,re,oe,se;g.parameters={...g.parameters,docs:{...(ae=g.parameters)==null?void 0:ae.docs,source:{originalSource:`{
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
}`,...(re=(ne=g.parameters)==null?void 0:ne.docs)==null?void 0:re.source},description:{story:`DatePicker with individual days excluded.
\`excludeDates\` disables days *inside* the allowed window -- blackout dates,
weekends, holidays -- as either an explicit list or a predicate. It does not
change which months can be navigated to, since exclusions are holes rather
than edges.`,...(se=(oe=g.parameters)==null?void 0:oe.docs)==null?void 0:se.description}}};var de,ie,ce,le,ue;x.parameters={...x.parameters,docs:{...(de=x.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <DatePickerWithValidation />,
  args: {
    onChange: () => {}
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithValidation,
        language: 'tsx'
      }
    }
  }
}`,...(ce=(ie=x.parameters)==null?void 0:ie.docs)==null?void 0:ce.source},description:{story:"The form has `noValidate`, so the app checks for a date on submit and shows its own message\nwith FormItem's `errorText`, which sets `aria-invalid` and links the message to the button.\nPicking a date clears it. Without `noValidate`, `required` would block the form with the\nbrowser's own message instead.",...(ue=(le=x.parameters)==null?void 0:le.docs)==null?void 0:ue.description}}};const Ie=["Playground","Default","WithValue","WithStartAndEndMonth","CustomPlaceholder","WithDisplayFormat","WithMinAndMaxDate","WithExcludedDates","WithValidation"],Ye=Object.freeze(Object.defineProperty({__proto__:null,CustomPlaceholder:h,Default:u,Playground:l,WithDisplayFormat:D,WithExcludedDates:g,WithMinAndMaxDate:y,WithStartAndEndMonth:p,WithValidation:x,WithValue:m,__namedExportsOrder:Ie,default:_e},Symbol.toStringTag,{value:"Module"}));export{Ye as D,l as P};

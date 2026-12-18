import{j as t}from"./jsx-runtime-DSvmvvsx.js";import{a as k}from"./storybook-Bgs9PuzA.js";import{f as Me}from"./FormValueInput-BLS2-jIx.js";import{D as r}from"./DatePicker-BZf2ReOq.js";import{A as We}from"./A11yDebugHarness-CvY3sIf7.js";import{r as o}from"./index-B0WjJBI_.js";import{s as Ne}from"./subDays-B8KWNmSQ.js";import{b as v}from"./Calendar-CKOGHpd9.js";import{B as Ve}from"./Button-CuNIfHb9.js";import{F as je}from"./FormItem-vjKPAYQj.js";import{f as Ae}from"./format-BCCcfMdQ.js";const fe=()=>{const[e,a]=o.useState(void 0);return t.jsxs(We,{children:[t.jsx(r,{placeholder:"Pick a date",value:e,onChange:a}),t.jsxs("p",{"aria-hidden":"true",className:"text-sm text-muted-foreground",children:["Selected date:"," ",t.jsx("span",{className:"font-medium",children:e?e.toLocaleDateString():"none"})]})]})};fe.__docgenInfo={description:`Debug harness for the DatePicker's screen-reader output. Focus the trigger to
confirm its accessible name reads back the field label + the selected date,
and watch focus/live-region events as you open the calendar and choose a day.`,methods:[],displayName:"DatePickerAnnouncementDebug"};const Ee=`import { A11yDebugHarness } from '@/stories/A11yDebugHarness';
import { useState } from 'react';
import { DatePicker } from '../src/DatePicker';

/**
 * Debug harness for the DatePicker's screen-reader output. Focus the trigger to
 * confirm its accessible name reads back the field label + the selected date,
 * and watch focus/live-region events as you open the calendar and choose a day.
 */
export const DatePickerAnnouncementDebug = () => {
  const [value, setValue] = useState<Date | undefined>(undefined);
  return (
    <A11yDebugHarness>
      <DatePicker placeholder="Pick a date" value={value} onChange={setValue} />
      {/* aria-hidden so the screen reader only reads the DatePicker itself. */}
      <p aria-hidden="true" className="text-sm text-muted-foreground">
        Selected date:{' '}
        <span className="font-medium">{value ? value.toLocaleDateString() : 'none'}</span>
      </p>
    </A11yDebugHarness>
  );
};
`,xe=({placeholder:e="Pick a date",...a})=>{const[n,s]=o.useState(a.value);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:e,value:n,onChange:s,...a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",n?n.toLocaleDateString():"none"]})]})};xe.__docgenInfo={description:"",methods:[],displayName:"DatePickerDefault",props:{placeholder:{defaultValue:{value:"'Pick a date'",computed:!1},required:!1}}};const ke=()=>{const[e,a]=o.useState(new Date("2024-03-15"));return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:"Pick a date",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",e?e.toLocaleDateString():"none"]})]})};ke.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithValue"};const ve=()=>{const[e,a]=o.useState(void 0);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{endMonth:new Date(2025,11),placeholder:"Pick a date",startMonth:new Date(2020,0),value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Navigation is limited to Jan 2020 - Dec 2025, but every day within those months stays selectable. Selected date: ",e?e.toLocaleDateString():"none"]})]})};ve.__docgenInfo={description:"Deprecated -- prefer `minDate`/`maxDate`, as shown in the WithMinAndMaxDate\ndemo. `startMonth`/`endMonth` only limit navigation, so every day in January\n2020 and December 2025 below remains selectable.",methods:[],displayName:"DatePickerWithStartAndEndMonth"};const Pe=()=>{const[e,a]=o.useState(void 0);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{placeholder:"Select your birthday",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected date: ",e?e.toLocaleDateString():"none"]})]})};Pe.__docgenInfo={description:"",methods:[],displayName:"DatePickerCustomPlaceholder"};const be=()=>{const[e,a]=o.useState(void 0),n=new Date,s=Ne(n),d=v(n,30);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{maxDate:d,minDate:s,placeholder:"Pick a date",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selectable between ",s.toLocaleDateString()," and ",d.toLocaleDateString(),". Selected date: ",e?e.toLocaleDateString():"none"]})]})};be.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithMinAndMaxDate"};const Se=()=>{const[e,a]=o.useState(void 0),n=new Date,s=[v(n,3),v(n,4)];return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{excludeDates:d=>d.getDay()===0||d.getDay()===6||s.some(c=>c.toDateString()===d.toDateString()),placeholder:"Pick a weekday",value:e,onChange:a}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Weekends and two blackout days are disabled. Selected date:"," ",e?e.toLocaleDateString():"none"]})]})};Se.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithExcludedDates"};const we=()=>{const[e,a]=o.useState(new Date(2024,2,14)),[n,s]=o.useState(new Date(2024,2,14)),[d,c]=o.useState(new Date(2024,2,14));return t.jsxs("div",{className:"space-y-4",children:[t.jsx(r,{displayFormat:"MM/dd/yyyy",value:e,onChange:a}),t.jsx(r,{displayFormat:"EEE, MMM d, yyyy",value:n,onChange:s}),t.jsx(r,{displayFormat:i=>i.toLocaleDateString("de-DE",{dateStyle:"long"}),value:d,onChange:c})]})};we.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithDisplayFormat"};const Fe=`import { useState } from 'react';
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
`,_e=`import { useState } from 'react';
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
`,Le=`import { useState } from 'react';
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
`,Ie=`import { useState } from 'react';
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
`,Be=`import { addDays, subDays } from 'date-fns';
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
`,Te=`import { addDays } from 'date-fns';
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
`,qe=`import { useState } from 'react';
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
`,Ce=()=>{const[e,a]=o.useState(void 0),[n,s]=o.useState(),[d,c]=o.useState();return t.jsxs("form",{noValidate:!0,className:"max-w-xs space-y-4",onSubmit:i=>{if(i.preventDefault(),!e){s("Choose an appointment date"),c(void 0);return}c(Ae(e,"yyyy-MM-dd"))},children:[t.jsx(je,{isRequired:!0,errorText:n,label:"Appointment date",children:t.jsx(r,{required:!0,id:"appointment-date-validation",name:"appointment",value:e,onChange:i=>{a(i),i&&s(void 0)}})}),t.jsx(Ve,{type:"submit",variant:"primary",children:"Book"}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Booked: ",d??"nothing yet"]})]})};Ce.__docgenInfo={description:"",methods:[],displayName:"DatePickerWithValidation"};const Re=`import { format } from 'date-fns';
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
`,{useArgs:Oe}=__STORYBOOK_MODULE_PREVIEW_API__,He={title:"Data & Display/DatePicker",component:r,parameters:{},argTypes:{value:{control:"date",table:{type:{summary:"Date"}}},displayFormat:{control:"text",table:{type:{summary:"string | ((date: Date) => ReactNode)"},defaultValue:{summary:"'LLLL d, y'"}}},placeholder:{control:"text",table:{type:{summary:"string"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},minDate:{control:"date",table:{type:{summary:"Date"}}},maxDate:{control:"date",table:{type:{summary:"Date"}}},excludeDates:{control:!1,table:{type:{summary:"Date[] | ((date: Date) => boolean)"}}},startMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},endMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},className:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},Je=e=>a=>{try{return Me(a,e)}catch(n){return n instanceof Error?n.message:String(n)}};function ze(e){const[,a]=Oe();return t.jsx(r,{...e,displayFormat:Je(e.displayFormat),endMonth:k(e.endMonth),maxDate:k(e.maxDate),minDate:k(e.minDate),startMonth:k(e.startMonth),value:k(e.value),onChange:n=>a({value:n})})}const l={render:ze,args:{value:void 0,onChange:()=>{},placeholder:"Pick a date"}},u={render:e=>t.jsx(xe,{...e}),args:{value:void 0,onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:Fe,language:"tsx"}}}},m={render:()=>t.jsx(ke,{}),args:{value:new Date("2024-03-15"),onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:_e,language:"tsx"}}}},p={render:()=>t.jsx(ve,{}),args:{onChange:()=>{},placeholder:"Pick a date",startMonth:new Date(2020,0),endMonth:new Date(2025,11)},parameters:{docs:{source:{code:Le,language:"tsx"}}}},h={render:()=>t.jsx(Pe,{}),args:{value:void 0,onChange:()=>{},placeholder:"Select your birthday"},parameters:{docs:{source:{code:Ie,language:"tsx"}}}},D={render:()=>t.jsx(we,{}),args:{value:new Date(2024,2,14),onChange:()=>{},displayFormat:"MM/dd/yyyy"},parameters:{docs:{source:{code:qe,language:"tsx"}}}},g={render:()=>t.jsx(be,{}),args:{onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:Be,language:"tsx"}}}},y={render:()=>t.jsx(Se,{}),args:{onChange:()=>{},placeholder:"Pick a date"},parameters:{docs:{source:{code:Te,language:"tsx"}}}},f={render:()=>t.jsx(Ce,{}),args:{onChange:()=>{}},parameters:{docs:{source:{code:Re,language:"tsx"}}}},x={render:()=>t.jsx(fe,{}),args:{value:void 0,onChange:()=>{}},tags:["!autodocs"],parameters:{docs:{source:{code:Ee,language:"tsx"}}}};var P,b,S,w,C;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: PlaygroundRender,
  args: {
    value: undefined,
    onChange: () => {},
    placeholder: 'Pick a date'
  }
}`,...(S=(b=l.parameters)==null?void 0:b.docs)==null?void 0:S.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(C=(w=l.parameters)==null?void 0:w.docs)==null?void 0:C.description}}};var M,W,N,V,j;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(N=(W=u.parameters)==null?void 0:W.docs)==null?void 0:N.source},description:{story:`The default state of the DatePicker component.
Shows the basic date picker with no pre-selected date.`,...(j=(V=u.parameters)==null?void 0:V.docs)==null?void 0:j.description}}};var A,E,F,_,L;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
Demonstrates how the component appears with an initial date value.`,...(L=(_=m.parameters)==null?void 0:_.docs)==null?void 0:L.description}}};var I,B,T,q,R;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(T=(B=p.parameters)==null?void 0:B.docs)==null?void 0:T.source},description:{story:'**Deprecated -- prefer `minDate`/`maxDate`.**\n\n`startMonth`/`endMonth` limit which months the user can navigate to. They\nwork at month granularity and never blocked selection: every day within the\nboundary months stays selectable, so they cannot express a bound like "no\nearlier than the 15th". They remain honoured, and still take precedence over\nthe months derived from `minDate`/`maxDate`, for the uncommon case of letting\nusers browse a wider range than they can select.',...(R=(q=p.parameters)==null?void 0:q.docs)==null?void 0:R.description}}};var O,H,J,z,U;h.parameters={...h.parameters,docs:{...(O=h.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(J=(H=h.parameters)==null?void 0:H.docs)==null?void 0:J.source},description:{story:`DatePicker with custom placeholder text.
Shows how to customize the placeholder message when no date is selected.`,...(U=(z=h.parameters)==null?void 0:z.docs)==null?void 0:U.description}}};var G,K,Y,Q,X;D.parameters={...D.parameters,docs:{...(G=D.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(Y=(K=D.parameters)==null?void 0:K.docs)==null?void 0:Y.source},description:{story:"Change how the picked date is shown on the button with `displayFormat`: a date-fns\npattern, or a function for anything a pattern can't do, such as another language.\nThe submitted value stays in `yyyy-MM-dd`.",...(X=(Q=D.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};var Z,$,ee,te,ae;g.parameters={...g.parameters,docs:{...(Z=g.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(ee=($=g.parameters)==null?void 0:$.docs)==null?void 0:ee.source},description:{story:"DatePicker restricted to a specific range of days.\n`minDate` and `maxDate` are inclusive: days outside the window are disabled\nin the calendar and cannot be selected by mouse or keyboard. Navigation is\nlimited to the surrounding months unless `startMonth`/`endMonth` are set\nexplicitly.",...(ae=(te=g.parameters)==null?void 0:te.docs)==null?void 0:ae.description}}};var ne,re,oe,se,de;y.parameters={...y.parameters,docs:{...(ne=y.parameters)==null?void 0:ne.docs,source:{originalSource:`{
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
}`,...(oe=(re=y.parameters)==null?void 0:re.docs)==null?void 0:oe.source},description:{story:`DatePicker with individual days excluded.
\`excludeDates\` disables days *inside* the allowed window -- blackout dates,
weekends, holidays -- as either an explicit list or a predicate. It does not
change which months can be navigated to, since exclusions are holes rather
than edges.`,...(de=(se=y.parameters)==null?void 0:se.docs)==null?void 0:de.description}}};var ce,ie,le,ue,me;f.parameters={...f.parameters,docs:{...(ce=f.parameters)==null?void 0:ce.docs,source:{originalSource:`{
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
}`,...(le=(ie=f.parameters)==null?void 0:ie.docs)==null?void 0:le.source},description:{story:"The form has `noValidate`, so the app checks for a date on submit and shows its own message\nwith FormItem's `errorText`, which sets `aria-invalid` and links the message to the button.\nPicking a date clears it. Without `noValidate`, `required` would block the form with the\nbrowser's own message instead.",...(me=(ue=f.parameters)==null?void 0:ue.docs)==null?void 0:me.description}}};var pe,he,De,ge,ye;x.parameters={...x.parameters,docs:{...(pe=x.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: () => <DatePickerAnnouncementDebug />,
  args: {
    value: undefined,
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
}`,...(De=(he=x.parameters)==null?void 0:he.docs)==null?void 0:De.source},description:{story:`Debug harness (508). Focus the trigger to confirm its accessible name reads
back the field label + the selected date, and watch focus/live-region events
as you open the calendar and choose a day. The debug panels are aria-hidden
so a screen reader reads only the DatePicker.`,...(ye=(ge=x.parameters)==null?void 0:ge.docs)==null?void 0:ye.description}}};const Ue=["Playground","Default","WithValue","WithStartAndEndMonth","CustomPlaceholder","WithDisplayFormat","WithMinAndMaxDate","WithExcludedDates","WithValidation","AnnouncementDebug"],rt=Object.freeze(Object.defineProperty({__proto__:null,AnnouncementDebug:x,CustomPlaceholder:h,Default:u,Playground:l,WithDisplayFormat:D,WithExcludedDates:y,WithMinAndMaxDate:g,WithStartAndEndMonth:p,WithValidation:f,WithValue:m,__namedExportsOrder:Ue,default:He},Symbol.toStringTag,{value:"Module"}));export{rt as D,l as P};

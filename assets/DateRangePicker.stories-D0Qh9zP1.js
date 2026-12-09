import{j as t}from"./jsx-runtime-DSvmvvsx.js";import{t as S,a as l}from"./storybook-Bgs9PuzA.js";import{f as De}from"./FormValueInput-BLS2-jIx.js";import{D as o}from"./DateRangePicker-8d5PA61p.js";import{r as s}from"./index-B0WjJBI_.js";import{d as ce,b as fe}from"./Calendar-CKOGHpd9.js";import{s as ye}from"./subDays-B8KWNmSQ.js";import{B as xe}from"./Button-CuNIfHb9.js";import{F as Se}from"./FormItem-vjKPAYQj.js";import{f as v}from"./format-BCCcfMdQ.js";const ie=({placeholder:e={from:"Start date",to:"End date"},...n})=>{const[a,r]=s.useState(n.value||{});return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{placeholder:e,value:a,onChange:r,...n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",a.from?a.to?t.jsxs(t.Fragment,{children:[a.from.toLocaleDateString()," - ",a.to.toLocaleDateString()]}):a.from.toLocaleDateString():"none"]})]})};ie.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerDefault",props:{placeholder:{defaultValue:{value:"{ from: 'Start date', to: 'End date' }",computed:!1},required:!1}}};const le=()=>{const[e,n]=s.useState({from:ce(new Date,-2),to:new Date});return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",e.from?e.to?t.jsxs(t.Fragment,{children:[e.from.toLocaleDateString()," - ",e.to.toLocaleDateString()]}):e.from.toLocaleDateString():"none"]})]})};le.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithValue"};const me=()=>{const[e,n]=s.useState({});return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{placeholder:{from:"Check-in date",to:"Check-out date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",e.from?e.to?t.jsxs(t.Fragment,{children:[e.from.toLocaleDateString()," - ",e.to.toLocaleDateString()]}):e.from.toLocaleDateString():"none"]})]})};me.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerCustomPlaceholders"};const ue=()=>{const[e,n]=s.useState({}),a=new Date,r=ye(a),d=fe(a,30);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{maxDate:d,minDate:r,placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selectable between ",r.toLocaleDateString()," and ",d.toLocaleDateString(),". Selected range:"," ",e.from?`${e.from.toLocaleDateString()}${e.to?` - ${e.to.toLocaleDateString()}`:""}`:"none"]})]})};ue.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithMinAndMaxDate"};const ge=()=>{const[e,n]=s.useState({}),a=r=>r.getDay()===0||r.getDay()===6;return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{excludeDates:a,placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Weekends are disabled, and a range may not span one — picking an end date across a weekend starts a new range instead. Selected range:"," ",e.from?`${e.from.toLocaleDateString()}${e.to?` - ${e.to.toLocaleDateString()}`:""}`:"none"]})]})};ge.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithExcludedDates"};const x={from:new Date(2024,2,14),to:new Date(2024,2,21)},pe=()=>{const[e,n]=s.useState(x),[a,r]=s.useState(x),[d,i]=s.useState(x);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{displayFormat:"MM/dd/yyyy",value:e,onChange:n}),t.jsx(o,{displayFormat:"EEE, MMM d, yyyy",value:a,onChange:r}),t.jsx(o,{displayFormat:c=>c.toLocaleDateString("de-DE",{dateStyle:"long"}),value:d,onChange:i})]})};pe.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithDisplayFormat"};const ve=`import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange, DateRangePickerProps } from '../types';

export const DateRangePickerDefault = ({
  placeholder = { from: 'Start date', to: 'End date' },
  ...args
}: Partial<DateRangePickerProps>) => {
  const [value, setValue] = useState<DateRange>(args.value || {});
  return (
    <div className="space-y-4">
      <DateRangePicker placeholder={placeholder} value={value} onChange={setValue} {...args} />
      <p className="text-sm text-muted-foreground">
        Selected range:{' '}
        {value.from ? (
          value.to ? (
            <>
              {value.from.toLocaleDateString()} - {value.to.toLocaleDateString()}
            </>
          ) : (
            value.from.toLocaleDateString()
          )
        ) : (
          'none'
        )}
      </p>
    </div>
  );
};
`,ke=`import { addWeeks } from 'date-fns';
import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

export const DateRangePickerWithValue = () => {
  const [value, setValue] = useState<DateRange>({
    from: addWeeks(new Date(), -2), // 2 weeks before
    to: new Date(),
  });
  return (
    <div className="space-y-4">
      <DateRangePicker
        placeholder={{
          from: 'Start date',
          to: 'End date',
        }}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected range:{' '}
        {value.from ? (
          value.to ? (
            <>
              {value.from.toLocaleDateString()} - {value.to.toLocaleDateString()}
            </>
          ) : (
            value.from.toLocaleDateString()
          )
        ) : (
          'none'
        )}
      </p>
    </div>
  );
};
`,Re=`import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

export const DateRangePickerCustomPlaceholders = () => {
  const [value, setValue] = useState<DateRange>({});
  return (
    <div className="space-y-4">
      <DateRangePicker
        placeholder={{
          from: 'Check-in date',
          to: 'Check-out date',
        }}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected range:{' '}
        {value.from ? (
          value.to ? (
            <>
              {value.from.toLocaleDateString()} - {value.to.toLocaleDateString()}
            </>
          ) : (
            value.from.toLocaleDateString()
          )
        ) : (
          'none'
        )}
      </p>
    </div>
  );
};
`,Pe=`import { addDays, subDays } from 'date-fns';
import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

export const DateRangePickerWithMinAndMaxDate = () => {
  const [value, setValue] = useState<DateRange>({});
  const today = new Date();
  const minDate = subDays(today, 7);
  const maxDate = addDays(today, 30);

  return (
    <div className="space-y-4">
      <DateRangePicker
        maxDate={maxDate}
        minDate={minDate}
        placeholder={{ from: 'Start date', to: 'End date' }}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selectable between {minDate.toLocaleDateString()} and {maxDate.toLocaleDateString()}.
        Selected range:{' '}
        {value.from
          ? \`\${value.from.toLocaleDateString()}\${value.to ? \` - \${value.to.toLocaleDateString()}\` : ''}\`
          : 'none'}
      </p>
    </div>
  );
};
`,Ce=`import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

export const DateRangePickerWithExcludedDates = () => {
  const [value, setValue] = useState<DateRange>({});
  const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

  return (
    <div className="space-y-4">
      <DateRangePicker
        excludeDates={isWeekend}
        placeholder={{ from: 'Start date', to: 'End date' }}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Weekends are disabled, and a range may not span one — picking an end date across a weekend
        starts a new range instead. Selected range:{' '}
        {value.from
          ? \`\${value.from.toLocaleDateString()}\${value.to ? \` - \${value.to.toLocaleDateString()}\` : ''}\`
          : 'none'}
      </p>
    </div>
  );
};
`,he=()=>{const[e,n]=s.useState({}),[a,r]=s.useState(),[d,i]=s.useState();return t.jsxs("form",{noValidate:!0,className:"max-w-md space-y-4",onSubmit:c=>{if(c.preventDefault(),!e.from||!e.to){r(e.from?"Choose an end date":"Choose your travel dates"),i(void 0);return}i(`${v(e.from,"yyyy-MM-dd")} to ${v(e.to,"yyyy-MM-dd")}`)},children:[t.jsx(Se,{isRequired:!0,errorText:a,hintText:"Pick a start date, then an end date",label:"Travel dates",children:t.jsx(o,{required:!0,id:"travel-dates-validation",name:"trip",value:e,onChange:c=>{n(c),c.from&&c.to&&r(void 0)}})}),t.jsx(xe,{type:"submit",variant:"primary",children:"Search"}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Searching: ",d??"nothing yet"]})]})};he.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithValidation"};const be=`import { format } from 'date-fns';
import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

export const DateRangePickerWithValidation = () => {
  const [value, setValue] = useState<DateRange>({});
  const [error, setError] = useState<string>();
  const [searched, setSearched] = useState<string>();

  return (
    <form
      noValidate
      className="max-w-md space-y-4"
      onSubmit={event => {
        event.preventDefault();
        if (!value.from || !value.to) {
          setError(value.from ? 'Choose an end date' : 'Choose your travel dates');
          setSearched(undefined);
          return;
        }
        setSearched(\`\${format(value.from, 'yyyy-MM-dd')} to \${format(value.to, 'yyyy-MM-dd')}\`);
      }}
    >
      <FormItem
        isRequired
        errorText={error}
        hintText="Pick a start date, then an end date"
        label="Travel dates"
      >
        <DateRangePicker
          required
          id="travel-dates-validation"
          name="trip"
          value={value}
          onChange={range => {
            setValue(range);
            if (range.from && range.to) setError(undefined);
          }}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Search
      </Button>
      <p className="text-sm text-muted-foreground">Searching: {searched ?? 'nothing yet'}</p>
    </form>
  );
};
`,we=`import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

const initialRange: DateRange = { from: new Date(2024, 2, 14), to: new Date(2024, 2, 21) };

export const DateRangePickerWithDisplayFormat = () => {
  const [numeric, setNumeric] = useState<DateRange>(initialRange);
  const [pattern, setPattern] = useState<DateRange>(initialRange);
  const [formatter, setFormatter] = useState<DateRange>(initialRange);
  return (
    <div className="space-y-4">
      {/* A numeric date-fns pattern */}
      <DateRangePicker displayFormat="MM/dd/yyyy" value={numeric} onChange={setNumeric} />
      {/* A date-fns pattern with the day of the week */}
      <DateRangePicker displayFormat="EEE, MMM d, yyyy" value={pattern} onChange={setPattern} />
      {/* A function, here using Intl for German dates */}
      <DateRangePicker
        displayFormat={date => date.toLocaleDateString('de-DE', { dateStyle: 'long' })}
        value={formatter}
        onChange={setFormatter}
      />
    </div>
  );
};
`,{useArgs:We}=__STORYBOOK_MODULE_PREVIEW_API__,Me={title:"Data & Display/DateRangePicker",component:o,parameters:{},argTypes:{value:{control:"object",table:{type:{summary:"DateRange"}}},displayFormat:{control:"text",table:{type:{summary:"string | ((date: Date) => ReactNode)"},defaultValue:{summary:"'LLLL d, y'"}}},placeholder:{control:"object",table:{type:{summary:"{ from?: string, to?: string }"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},minDate:{control:"date",table:{type:{summary:"Date"}}},maxDate:{control:"date",table:{type:{summary:"Date"}}},excludeDates:{control:!1,table:{type:{summary:"Date[] | ((date: Date) => boolean)"}}},startMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},endMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},className:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},Ee=e=>n=>{try{return De(n,e)}catch(a){return a instanceof Error?a.message:String(a)}};function je(e){var a,r;const[,n]=We();return t.jsx(o,{...e,displayFormat:Ee(e.displayFormat),endMonth:l(e.endMonth),maxDate:l(e.maxDate),minDate:l(e.minDate),startMonth:l(e.startMonth),value:{from:l((a=e.value)==null?void 0:a.from),to:l((r=e.value)==null?void 0:r.to)},onChange:({from:d,to:i})=>n({value:{from:S(d),to:S(i)}})})}const m={render:je,args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}}},u={render:e=>t.jsx(ie,{...e}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:ve,language:"tsx"}}}},g={render:()=>t.jsx(le,{}),args:{value:{from:ce(new Date,-2),to:new Date},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:ke,language:"tsx"}}}},p={render:()=>t.jsx(me,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Check-in date",to:"Check-out date"}},parameters:{docs:{source:{code:Re,language:"tsx"}}}},h={render:()=>t.jsx(pe,{}),args:{value:{from:new Date(2024,2,14),to:new Date(2024,2,21)},onChange:()=>{},displayFormat:"MM/dd/yyyy"},parameters:{docs:{source:{code:we,language:"tsx"}}}},D={render:()=>t.jsx(ue,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:Pe,language:"tsx"}}}},f={render:()=>t.jsx(ge,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:Ce,language:"tsx"}}}},y={render:()=>t.jsx(he,{}),args:{value:{},onChange:()=>{}},parameters:{docs:{source:{code:be,language:"tsx"}}}};var k,R,P,C,b;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: PlaygroundRender,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date'
    }
  }
}`,...(P=(R=m.parameters)==null?void 0:R.docs)==null?void 0:P.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(b=(C=m.parameters)==null?void 0:C.docs)==null?void 0:b.description}}};var w,W,M,E,j;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => <DateRangePickerDefault {...args} />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date'
    }
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault,
        language: 'tsx'
      }
    }
  }
}`,...(M=(W=u.parameters)==null?void 0:W.docs)==null?void 0:M.source},description:{story:`The default state of the DateRangePicker component.
Shows the basic date range picker with no pre-selected dates.`,...(j=(E=u.parameters)==null?void 0:E.docs)==null?void 0:j.description}}};var V,N,L,F,_;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => <DateRangePickerWithValue />,
  args: {
    value: {
      from: addWeeks(new Date(), -2),
      // 2 weeks before
      to: new Date()
    },
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date'
    }
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithValue,
        language: 'tsx'
      }
    }
  }
}`,...(L=(N=g.parameters)==null?void 0:N.docs)==null?void 0:L.source},description:{story:`DateRangePicker with pre-selected date range.
Demonstrates how the component appears with initial start and end dates.`,...(_=(F=g.parameters)==null?void 0:F.docs)==null?void 0:_.description}}};var I,T,$,A,q;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <DateRangePickerCustomPlaceholders />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Check-in date',
      to: 'Check-out date'
    }
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeCustomPlaceholders,
        language: 'tsx'
      }
    }
  }
}`,...($=(T=p.parameters)==null?void 0:T.docs)==null?void 0:$.source},description:{story:`DateRangePicker with custom placeholder text.
Shows how to customize the placeholder messages for both start and end dates.`,...(q=(A=p.parameters)==null?void 0:A.docs)==null?void 0:q.description}}};var B,O,z,U,G;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <DateRangePickerWithDisplayFormat />,
  args: {
    value: {
      from: new Date(2024, 2, 14),
      to: new Date(2024, 2, 21)
    },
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
}`,...(z=(O=h.parameters)==null?void 0:O.docs)==null?void 0:z.source},description:{story:"Change how each end of the range is shown on the button with `displayFormat`: a date-fns\npattern, or a function for anything a pattern can't do, such as another language. The two\nends are joined with an en dash. The submitted value stays in `yyyy-MM-dd`.",...(G=(U=h.parameters)==null?void 0:U.docs)==null?void 0:G.description}}};var K,Y,H,J,Q;D.parameters={...D.parameters,docs:{...(K=D.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => <DateRangePickerWithMinAndMaxDate />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date'
    }
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithMinAndMaxDate,
        language: 'tsx'
      }
    }
  }
}`,...(H=(Y=D.parameters)==null?void 0:Y.docs)==null?void 0:H.source},description:{story:"DateRangePicker restricted to a specific range of days.\n`minDate` and `maxDate` are inclusive: days outside the window are disabled\nin the calendar, so neither end of the selected range can fall outside it.\nNavigation is limited to the surrounding months unless `startMonth`/`endMonth`\nare set explicitly.",...(Q=(J=D.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var X,Z,ee,te,ae;f.parameters={...f.parameters,docs:{...(X=f.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <DateRangePickerWithExcludedDates />,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date'
    }
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithExcludedDates,
        language: 'tsx'
      }
    }
  }
}`,...(ee=(Z=f.parameters)==null?void 0:Z.docs)==null?void 0:ee.source},description:{story:`DateRangePicker with individual days excluded.
\`excludeDates\` disables days *inside* the allowed window, so they cannot be
used as either end of a range. A range may also not span an excluded day:
picking an end date across one starts a new range from that day instead.`,...(ae=(te=f.parameters)==null?void 0:te.docs)==null?void 0:ae.description}}};var ne,re,oe,se,de;y.parameters={...y.parameters,docs:{...(ne=y.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: () => <DateRangePickerWithValidation />,
  args: {
    value: {},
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
}`,...(oe=(re=y.parameters)==null?void 0:re.docs)==null?void 0:oe.source},description:{story:"The form has `noValidate`, so the app checks both dates on submit and shows its own message\nwith FormItem's `errorText`: one for no range, and another for a start date with no end.\nCompleting the range clears it. Without `noValidate`, `required` would block the form with\nthe browser's own message instead.",...(de=(se=y.parameters)==null?void 0:se.docs)==null?void 0:de.description}}};const Ve=["Playground","Default","WithValue","CustomPlaceholders","WithDisplayFormat","WithMinAndMaxDate","WithExcludedDates","WithValidation"],Oe=Object.freeze(Object.defineProperty({__proto__:null,CustomPlaceholders:p,Default:u,Playground:m,WithDisplayFormat:h,WithExcludedDates:f,WithMinAndMaxDate:D,WithValidation:y,WithValue:g,__namedExportsOrder:Ve,default:Me},Symbol.toStringTag,{value:"Module"}));export{Oe as D,m as P};

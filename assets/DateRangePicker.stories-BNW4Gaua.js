import{j as a}from"./jsx-runtime-DSvmvvsx.js";import{t as f,a as c}from"./storybook-DA_ZxuyF.js";import{d as ee,b as ce,f as le}from"./date-display-BsFjLL7O.js";import{D as o}from"./DateRangePicker-BNpTsSAY.js";import{r as s}from"./index-B0WjJBI_.js";import{s as ie}from"./subDays-Bags2243.js";const ae=({placeholder:e={from:"Start date",to:"End date"},...n})=>{const[t,r]=s.useState(n.value||{});return a.jsxs("div",{className:"space-y-4",children:[a.jsx(o,{placeholder:e,value:t,onChange:r,...n}),a.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",t.from?t.to?a.jsxs(a.Fragment,{children:[t.from.toLocaleDateString()," - ",t.to.toLocaleDateString()]}):t.from.toLocaleDateString():"none"]})]})};ae.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerDefault",props:{placeholder:{defaultValue:{value:"{ from: 'Start date', to: 'End date' }",computed:!1},required:!1}}};const te=()=>{const[e,n]=s.useState({from:ee(new Date,-2),to:new Date});return a.jsxs("div",{className:"space-y-4",children:[a.jsx(o,{placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),a.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",e.from?e.to?a.jsxs(a.Fragment,{children:[e.from.toLocaleDateString()," - ",e.to.toLocaleDateString()]}):e.from.toLocaleDateString():"none"]})]})};te.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithValue"};const ne=()=>{const[e,n]=s.useState({});return a.jsxs("div",{className:"space-y-4",children:[a.jsx(o,{placeholder:{from:"Check-in date",to:"Check-out date"},value:e,onChange:n}),a.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",e.from?e.to?a.jsxs(a.Fragment,{children:[e.from.toLocaleDateString()," - ",e.to.toLocaleDateString()]}):e.from.toLocaleDateString():"none"]})]})};ne.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerCustomPlaceholders"};const re=()=>{const[e,n]=s.useState({}),t=new Date,r=ie(t),d=ce(t,30);return a.jsxs("div",{className:"space-y-4",children:[a.jsx(o,{maxDate:d,minDate:r,placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),a.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selectable between ",r.toLocaleDateString()," and ",d.toLocaleDateString(),". Selected range:"," ",e.from?`${e.from.toLocaleDateString()}${e.to?` - ${e.to.toLocaleDateString()}`:""}`:"none"]})]})};re.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithMinAndMaxDate"};const oe=()=>{const[e,n]=s.useState({}),t=r=>r.getDay()===0||r.getDay()===6;return a.jsxs("div",{className:"space-y-4",children:[a.jsx(o,{excludeDates:t,placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),a.jsxs("p",{className:"text-sm text-muted-foreground",children:["Weekends are disabled, and a range may not span one — picking an end date across a weekend starts a new range instead. Selected range:"," ",e.from?`${e.from.toLocaleDateString()}${e.to?` - ${e.to.toLocaleDateString()}`:""}`:"none"]})]})};oe.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithExcludedDates"};const y={from:new Date(2024,2,14),to:new Date(2024,2,21)},se=()=>{const[e,n]=s.useState(y),[t,r]=s.useState(y),[d,h]=s.useState(y);return a.jsxs("div",{className:"space-y-4",children:[a.jsx(o,{displayFormat:"MM/dd/yyyy",value:e,onChange:n}),a.jsx(o,{displayFormat:"EEE, MMM d, yyyy",value:t,onChange:r}),a.jsx(o,{displayFormat:de=>de.toLocaleDateString("de-DE",{dateStyle:"long"}),value:d,onChange:h})]})};se.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithDisplayFormat"};const me=`import { useState } from 'react';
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
`,ue=`import { addWeeks } from 'date-fns';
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
`,ge=`import { useState } from 'react';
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
`,pe=`import { addDays, subDays } from 'date-fns';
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
`,De=`import { useState } from 'react';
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
`,he=`import { useState } from 'react';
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
`,{useArgs:ye}=__STORYBOOK_MODULE_PREVIEW_API__,fe={title:"Data & Display/DateRangePicker",component:o,parameters:{},argTypes:{value:{control:"object",table:{type:{summary:"DateRange"}}},displayFormat:{control:"text",table:{type:{summary:"string | ((date: Date) => ReactNode)"},defaultValue:{summary:"'LLLL d, y'"}}},placeholder:{control:"object",table:{type:{summary:"{ from?: string, to?: string }"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},minDate:{control:"date",table:{type:{summary:"Date"}}},maxDate:{control:"date",table:{type:{summary:"Date"}}},excludeDates:{control:!1,table:{type:{summary:"Date[] | ((date: Date) => boolean)"}}},startMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},endMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},className:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},xe=e=>n=>{try{return le(n,e)}catch(t){return t instanceof Error?t.message:String(t)}};function Se(e){var t,r;const[,n]=ye();return a.jsx(o,{...e,displayFormat:xe(e.displayFormat),endMonth:c(e.endMonth),maxDate:c(e.maxDate),minDate:c(e.minDate),startMonth:c(e.startMonth),value:{from:c((t=e.value)==null?void 0:t.from),to:c((r=e.value)==null?void 0:r.to)},onChange:({from:d,to:h})=>n({value:{from:f(d),to:f(h)}})})}const l={render:Se,args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}}},i={render:e=>a.jsx(ae,{...e}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:me,language:"tsx"}}}},m={render:()=>a.jsx(te,{}),args:{value:{from:ee(new Date,-2),to:new Date},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:ue,language:"tsx"}}}},u={render:()=>a.jsx(ne,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Check-in date",to:"Check-out date"}},parameters:{docs:{source:{code:ge,language:"tsx"}}}},g={render:()=>a.jsx(se,{}),args:{value:{from:new Date(2024,2,14),to:new Date(2024,2,21)},onChange:()=>{},displayFormat:"MM/dd/yyyy"},parameters:{docs:{source:{code:he,language:"tsx"}}}},p={render:()=>a.jsx(re,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:pe,language:"tsx"}}}},D={render:()=>a.jsx(oe,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:De,language:"tsx"}}}};var x,S,v,k,R;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: PlaygroundRender,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date'
    }
  }
}`,...(v=(S=l.parameters)==null?void 0:S.docs)==null?void 0:v.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(R=(k=l.parameters)==null?void 0:k.docs)==null?void 0:R.description}}};var P,C,b,w,E;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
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
}`,...(b=(C=i.parameters)==null?void 0:C.docs)==null?void 0:b.source},description:{story:`The default state of the DateRangePicker component.
Shows the basic date range picker with no pre-selected dates.`,...(E=(w=i.parameters)==null?void 0:w.docs)==null?void 0:E.description}}};var M,W,L,j,N;m.parameters={...m.parameters,docs:{...(M=m.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(L=(W=m.parameters)==null?void 0:W.docs)==null?void 0:L.source},description:{story:`DateRangePicker with pre-selected date range.
Demonstrates how the component appears with initial start and end dates.`,...(N=(j=m.parameters)==null?void 0:j.docs)==null?void 0:N.description}}};var F,V,_,A,$;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(_=(V=u.parameters)==null?void 0:V.docs)==null?void 0:_.source},description:{story:`DateRangePicker with custom placeholder text.
Shows how to customize the placeholder messages for both start and end dates.`,...($=(A=u.parameters)==null?void 0:A.docs)==null?void 0:$.description}}};var I,T,O,q,z;g.parameters={...g.parameters,docs:{...(I=g.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(O=(T=g.parameters)==null?void 0:T.docs)==null?void 0:O.source},description:{story:"Change how each end of the range is shown on the button with `displayFormat`: a date-fns\npattern, or a function for anything a pattern can't do, such as another language. The two\nends are joined with an en dash. The submitted value stays in `yyyy-MM-dd`.",...(z=(q=g.parameters)==null?void 0:q.docs)==null?void 0:z.description}}};var U,B,G,K,Y;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...(G=(B=p.parameters)==null?void 0:B.docs)==null?void 0:G.source},description:{story:"DateRangePicker restricted to a specific range of days.\n`minDate` and `maxDate` are inclusive: days outside the window are disabled\nin the calendar, so neither end of the selected range can fall outside it.\nNavigation is limited to the surrounding months unless `startMonth`/`endMonth`\nare set explicitly.",...(Y=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Y.description}}};var H,J,Q,X,Z;D.parameters={...D.parameters,docs:{...(H=D.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(Q=(J=D.parameters)==null?void 0:J.docs)==null?void 0:Q.source},description:{story:`DateRangePicker with individual days excluded.
\`excludeDates\` disables days *inside* the allowed window, so they cannot be
used as either end of a range. A range may also not span an excluded day:
picking an end date across one starts a new range from that day instead.`,...(Z=(X=D.parameters)==null?void 0:X.docs)==null?void 0:Z.description}}};const ve=["Playground","Default","WithValue","CustomPlaceholders","WithDisplayFormat","WithMinAndMaxDate","WithExcludedDates"],Ee=Object.freeze(Object.defineProperty({__proto__:null,CustomPlaceholders:u,Default:i,Playground:l,WithDisplayFormat:g,WithExcludedDates:D,WithMinAndMaxDate:p,WithValue:m,__namedExportsOrder:ve,default:fe},Symbol.toStringTag,{value:"Module"}));export{Ee as D,l as P};

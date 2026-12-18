import{j as t}from"./jsx-runtime-DSvmvvsx.js";import{t as S,a as l}from"./storybook-Bgs9PuzA.js";import{f as Re}from"./FormValueInput-BLS2-jIx.js";import{D as o}from"./DateRangePicker-g-XQhr3L.js";import{A as Pe}from"./A11yDebugHarness-CvY3sIf7.js";import{r as s}from"./index-B0WjJBI_.js";import{d as pe,b as be}from"./Calendar-CKOGHpd9.js";import{s as Ce}from"./subDays-B8KWNmSQ.js";import{B as we}from"./Button-CuNIfHb9.js";import{F as We}from"./FormItem-vjKPAYQj.js";import{f as k}from"./format-BCCcfMdQ.js";const he=()=>{const[e,n]=s.useState({});return t.jsxs(Pe,{children:[t.jsx(o,{placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),t.jsxs("p",{"aria-hidden":"true",className:"text-sm text-muted-foreground",children:["Selected range:"," ",t.jsx("span",{className:"font-medium",children:e.from?e.to?`${e.from.toLocaleDateString()} - ${e.to.toLocaleDateString()}`:e.from.toLocaleDateString():"none"})]})]})};he.__docgenInfo={description:`Debug harness for the DateRangePicker's screen-reader output. Focus the
trigger to confirm its accessible name reads back the field label + the
selected range, and watch focus/live-region events as you pick start and end
dates.`,methods:[],displayName:"DateRangePickerAnnouncementDebug"};const Me=`import { A11yDebugHarness } from '@/stories/A11yDebugHarness';
import { useState } from 'react';
import { DateRangePicker } from '../src/DateRangePicker';
import type { DateRange } from '../types';

/**
 * Debug harness for the DateRangePicker's screen-reader output. Focus the
 * trigger to confirm its accessible name reads back the field label + the
 * selected range, and watch focus/live-region events as you pick start and end
 * dates.
 */
export const DateRangePickerAnnouncementDebug = () => {
  const [value, setValue] = useState<DateRange>({});
  return (
    <A11yDebugHarness>
      <DateRangePicker
        placeholder={{ from: 'Start date', to: 'End date' }}
        value={value}
        onChange={setValue}
      />
      {/* aria-hidden so the screen reader only reads the DateRangePicker itself. */}
      <p aria-hidden="true" className="text-sm text-muted-foreground">
        Selected range:{' '}
        <span className="font-medium">
          {value.from
            ? value.to
              ? \`\${value.from.toLocaleDateString()} - \${value.to.toLocaleDateString()}\`
              : value.from.toLocaleDateString()
            : 'none'}
        </span>
      </p>
    </A11yDebugHarness>
  );
};
`,De=({placeholder:e={from:"Start date",to:"End date"},...n})=>{const[a,r]=s.useState(n.value||{});return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{placeholder:e,value:a,onChange:r,...n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",a.from?a.to?t.jsxs(t.Fragment,{children:[a.from.toLocaleDateString()," - ",a.to.toLocaleDateString()]}):a.from.toLocaleDateString():"none"]})]})};De.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerDefault",props:{placeholder:{defaultValue:{value:"{ from: 'Start date', to: 'End date' }",computed:!1},required:!1}}};const fe=()=>{const[e,n]=s.useState({from:pe(new Date,-2),to:new Date});return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",e.from?e.to?t.jsxs(t.Fragment,{children:[e.from.toLocaleDateString()," - ",e.to.toLocaleDateString()]}):e.from.toLocaleDateString():"none"]})]})};fe.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithValue"};const ye=()=>{const[e,n]=s.useState({});return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{placeholder:{from:"Check-in date",to:"Check-out date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selected range:"," ",e.from?e.to?t.jsxs(t.Fragment,{children:[e.from.toLocaleDateString()," - ",e.to.toLocaleDateString()]}):e.from.toLocaleDateString():"none"]})]})};ye.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerCustomPlaceholders"};const xe=()=>{const[e,n]=s.useState({}),a=new Date,r=Ce(a),d=be(a,30);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{maxDate:d,minDate:r,placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Selectable between ",r.toLocaleDateString()," and ",d.toLocaleDateString(),". Selected range:"," ",e.from?`${e.from.toLocaleDateString()}${e.to?` - ${e.to.toLocaleDateString()}`:""}`:"none"]})]})};xe.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithMinAndMaxDate"};const ve=()=>{const[e,n]=s.useState({}),a=r=>r.getDay()===0||r.getDay()===6;return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{excludeDates:a,placeholder:{from:"Start date",to:"End date"},value:e,onChange:n}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Weekends are disabled, and a range may not span one — picking an end date across a weekend starts a new range instead. Selected range:"," ",e.from?`${e.from.toLocaleDateString()}${e.to?` - ${e.to.toLocaleDateString()}`:""}`:"none"]})]})};ve.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithExcludedDates"};const v={from:new Date(2024,2,14),to:new Date(2024,2,21)},Se=()=>{const[e,n]=s.useState(v),[a,r]=s.useState(v),[d,i]=s.useState(v);return t.jsxs("div",{className:"space-y-4",children:[t.jsx(o,{displayFormat:"MM/dd/yyyy",value:e,onChange:n}),t.jsx(o,{displayFormat:"EEE, MMM d, yyyy",value:a,onChange:r}),t.jsx(o,{displayFormat:c=>c.toLocaleDateString("de-DE",{dateStyle:"long"}),value:d,onChange:i})]})};Se.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithDisplayFormat"};const Ee=`import { useState } from 'react';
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
`,je=`import { addWeeks } from 'date-fns';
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
`,Ne=`import { useState } from 'react';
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
`,Ve=`import { addDays, subDays } from 'date-fns';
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
`,Le=`import { useState } from 'react';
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
`,ke=()=>{const[e,n]=s.useState({}),[a,r]=s.useState(),[d,i]=s.useState();return t.jsxs("form",{noValidate:!0,className:"max-w-md space-y-4",onSubmit:c=>{if(c.preventDefault(),!e.from||!e.to){r(e.from?"Choose an end date":"Choose your travel dates"),i(void 0);return}i(`${k(e.from,"yyyy-MM-dd")} to ${k(e.to,"yyyy-MM-dd")}`)},children:[t.jsx(We,{isRequired:!0,errorText:a,hintText:"Pick a start date, then an end date",label:"Travel dates",children:t.jsx(o,{required:!0,id:"travel-dates-validation",name:"trip",value:e,onChange:c=>{n(c),c.from&&c.to&&r(void 0)}})}),t.jsx(we,{type:"submit",variant:"primary",children:"Search"}),t.jsxs("p",{className:"text-sm text-muted-foreground",children:["Searching: ",d??"nothing yet"]})]})};ke.__docgenInfo={description:"",methods:[],displayName:"DateRangePickerWithValidation"};const Fe=`import { format } from 'date-fns';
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
`,Ae=`import { useState } from 'react';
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
`,{useArgs:_e}=__STORYBOOK_MODULE_PREVIEW_API__,$e={title:"Data & Display/DateRangePicker",component:o,parameters:{},argTypes:{value:{control:"object",table:{type:{summary:"DateRange"}}},displayFormat:{control:"text",table:{type:{summary:"string | ((date: Date) => ReactNode)"},defaultValue:{summary:"'LLLL d, y'"}}},placeholder:{control:"object",table:{type:{summary:"{ from?: string, to?: string }"}}},zIndex:{control:"number",table:{type:{summary:"number"}}},isDisabled:{control:"boolean",table:{type:{summary:"boolean"}}},minDate:{control:"date",table:{type:{summary:"Date"}}},maxDate:{control:"date",table:{type:{summary:"Date"}}},excludeDates:{control:!1,table:{type:{summary:"Date[] | ((date: Date) => boolean)"}}},startMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},endMonth:{control:"date",table:{category:"Deprecated",type:{summary:"Date"}}},className:{type:"string"},name:{control:"text",type:{name:"string",required:!1},table:{type:{summary:"string"}}},required:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}},autoFocus:{control:"boolean",type:{name:"boolean",required:!1},table:{type:{summary:"boolean"}}}}},Ie=e=>n=>{try{return Re(n,e)}catch(a){return a instanceof Error?a.message:String(a)}};function Te(e){var a,r;const[,n]=_e();return t.jsx(o,{...e,displayFormat:Ie(e.displayFormat),endMonth:l(e.endMonth),maxDate:l(e.maxDate),minDate:l(e.minDate),startMonth:l(e.startMonth),value:{from:l((a=e.value)==null?void 0:a.from),to:l((r=e.value)==null?void 0:r.to)},onChange:({from:d,to:i})=>n({value:{from:S(d),to:S(i)}})})}const m={render:Te,args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}}},u={render:e=>t.jsx(De,{...e}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:Ee,language:"tsx"}}}},g={render:()=>t.jsx(fe,{}),args:{value:{from:pe(new Date,-2),to:new Date},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:je,language:"tsx"}}}},p={render:()=>t.jsx(ye,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Check-in date",to:"Check-out date"}},parameters:{docs:{source:{code:Ne,language:"tsx"}}}},h={render:()=>t.jsx(Se,{}),args:{value:{from:new Date(2024,2,14),to:new Date(2024,2,21)},onChange:()=>{},displayFormat:"MM/dd/yyyy"},parameters:{docs:{source:{code:Ae,language:"tsx"}}}},D={render:()=>t.jsx(xe,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:Ve,language:"tsx"}}}},f={render:()=>t.jsx(ve,{}),args:{value:{},onChange:()=>{},placeholder:{from:"Start date",to:"End date"}},parameters:{docs:{source:{code:Le,language:"tsx"}}}},y={render:()=>t.jsx(ke,{}),args:{value:{},onChange:()=>{}},parameters:{docs:{source:{code:Fe,language:"tsx"}}}},x={render:()=>t.jsx(he,{}),args:{value:{},onChange:()=>{}},tags:["!autodocs"],parameters:{docs:{source:{code:Me,language:"tsx"}}}};var R,P,b,C,w;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: PlaygroundRender,
  args: {
    value: {},
    onChange: () => {},
    placeholder: {
      from: 'Start date',
      to: 'End date'
    }
  }
}`,...(b=(P=m.parameters)==null?void 0:P.docs)==null?void 0:b.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(w=(C=m.parameters)==null?void 0:C.docs)==null?void 0:w.description}}};var W,M,E,j,N;u.parameters={...u.parameters,docs:{...(W=u.parameters)==null?void 0:W.docs,source:{originalSource:`{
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
}`,...(E=(M=u.parameters)==null?void 0:M.docs)==null?void 0:E.source},description:{story:`The default state of the DateRangePicker component.
Shows the basic date range picker with no pre-selected dates.`,...(N=(j=u.parameters)==null?void 0:j.docs)==null?void 0:N.description}}};var V,L,F,A,_;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(F=(L=g.parameters)==null?void 0:L.docs)==null?void 0:F.source},description:{story:`DateRangePicker with pre-selected date range.
Demonstrates how the component appears with initial start and end dates.`,...(_=(A=g.parameters)==null?void 0:A.docs)==null?void 0:_.description}}};var $,I,T,q,B;p.parameters={...p.parameters,docs:{...($=p.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
}`,...(T=(I=p.parameters)==null?void 0:I.docs)==null?void 0:T.source},description:{story:`DateRangePicker with custom placeholder text.
Shows how to customize the placeholder messages for both start and end dates.`,...(B=(q=p.parameters)==null?void 0:q.docs)==null?void 0:B.description}}};var O,H,z,U,G;h.parameters={...h.parameters,docs:{...(O=h.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(z=(H=h.parameters)==null?void 0:H.docs)==null?void 0:z.source},description:{story:"Change how each end of the range is shown on the button with `displayFormat`: a date-fns\npattern, or a function for anything a pattern can't do, such as another language. The two\nends are joined with an en dash. The submitted value stays in `yyyy-MM-dd`.",...(G=(U=h.parameters)==null?void 0:U.docs)==null?void 0:G.description}}};var K,Y,J,Q,X;D.parameters={...D.parameters,docs:{...(K=D.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(J=(Y=D.parameters)==null?void 0:Y.docs)==null?void 0:J.source},description:{story:"DateRangePicker restricted to a specific range of days.\n`minDate` and `maxDate` are inclusive: days outside the window are disabled\nin the calendar, so neither end of the selected range can fall outside it.\nNavigation is limited to the surrounding months unless `startMonth`/`endMonth`\nare set explicitly.",...(X=(Q=D.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};var Z,ee,te,ae,ne;f.parameters={...f.parameters,docs:{...(Z=f.parameters)==null?void 0:Z.docs,source:{originalSource:`{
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
}`,...(te=(ee=f.parameters)==null?void 0:ee.docs)==null?void 0:te.source},description:{story:`DateRangePicker with individual days excluded.
\`excludeDates\` disables days *inside* the allowed window, so they cannot be
used as either end of a range. A range may also not span an excluded day:
picking an end date across one starts a new range from that day instead.`,...(ne=(ae=f.parameters)==null?void 0:ae.docs)==null?void 0:ne.description}}};var re,oe,se,de,ce;y.parameters={...y.parameters,docs:{...(re=y.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(se=(oe=y.parameters)==null?void 0:oe.docs)==null?void 0:se.source},description:{story:"The form has `noValidate`, so the app checks both dates on submit and shows its own message\nwith FormItem's `errorText`: one for no range, and another for a start date with no end.\nCompleting the range clears it. Without `noValidate`, `required` would block the form with\nthe browser's own message instead.",...(ce=(de=y.parameters)==null?void 0:de.docs)==null?void 0:ce.description}}};var ie,le,me,ue,ge;x.parameters={...x.parameters,docs:{...(ie=x.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <DateRangePickerAnnouncementDebug />,
  args: {
    value: {},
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
}`,...(me=(le=x.parameters)==null?void 0:le.docs)==null?void 0:me.source},description:{story:`Debug harness (508). Focus the trigger to confirm its accessible name reads
back the field label + the selected range, and watch focus/live-region events
as you pick start and end dates. The debug panels are aria-hidden so a screen
reader reads only the DateRangePicker.`,...(ge=(ue=x.parameters)==null?void 0:ue.docs)==null?void 0:ge.description}}};const qe=["Playground","Default","WithValue","CustomPlaceholders","WithDisplayFormat","WithMinAndMaxDate","WithExcludedDates","WithValidation","AnnouncementDebug"],Ze=Object.freeze(Object.defineProperty({__proto__:null,AnnouncementDebug:x,CustomPlaceholders:p,Default:u,Playground:m,WithDisplayFormat:h,WithExcludedDates:f,WithMinAndMaxDate:D,WithValidation:y,WithValue:g,__namedExportsOrder:qe,default:$e},Symbol.toStringTag,{value:"Module"}));export{Ze as D,m as P};

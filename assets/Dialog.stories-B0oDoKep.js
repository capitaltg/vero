import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{B as o}from"./Button-KpNYx_KJ.js";import{D as i,a as d,b as u,e as h,f as g,g as m,h as p,c as y}from"./DialogTitle-BS0W-UW4.js";import{r as $}from"./index-B0WjJBI_.js";import{C as ee}from"./Combobox-X545btQ2.js";const z=()=>e.jsxs(i,{children:[e.jsx(d,{asChild:!0,children:e.jsx(o,{variant:"primary",children:"Open Dialog"})}),e.jsxs(u,{closeOnOutsideClick:!1,children:[e.jsxs(h,{children:[e.jsx(g,{children:"Edit Profile"}),e.jsx(m,{children:"Make changes to your profile here. Click save when you're done."})]}),e.jsxs("div",{className:"grid gap-4 py-4",children:[e.jsxs("div",{className:"grid grid-cols-4 items-center gap-4",children:[e.jsx("label",{className:"text-right",htmlFor:"name",children:"Name"}),e.jsx("input",{className:"col-span-3 h-10 rounded-sm border border-input bg-background px-3",id:"name"})]}),e.jsxs("div",{className:"grid grid-cols-4 items-center gap-4",children:[e.jsx("label",{className:"text-right",htmlFor:"username",children:"Username"}),e.jsx("input",{className:"col-span-3 h-10 rounded-sm border border-input bg-background px-3",id:"username"})]})]}),e.jsx(p,{children:e.jsx(o,{type:"submit",variant:"primary",children:"Save changes"})})]})]});z.__docgenInfo={description:"",methods:[],displayName:"DialogDefault"};const oe=`import { Button } from '@/components/Button';
import { Dialog, DialogContent, DialogTrigger } from '../src/Dialog';
import { DialogDescription } from '../src/DialogDescription';
import { DialogFooter } from '../src/DialogFooter';
import { DialogHeader } from '../src/DialogHeader';
import { DialogTitle } from '../src/DialogTitle';

export const DialogDefault = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="primary">Open Dialog</Button>
    </DialogTrigger>
    {/* A stray click on the backdrop would lose what the user typed. */}
    <DialogContent closeOnOutsideClick={false}>
      <DialogHeader>
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogDescription>
          Make changes to your profile here. Click save when you're done.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <label className="text-right" htmlFor="name">
            Name
          </label>
          <input
            className="col-span-3 h-10 rounded-sm border border-input bg-background px-3"
            id="name"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <label className="text-right" htmlFor="username">
            Username
          </label>
          <input
            className="col-span-3 h-10 rounded-sm border border-input bg-background px-3"
            id="username"
          />
        </div>
      </div>
      <DialogFooter>
        <Button type="submit" variant="primary">
          Save changes
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
`,G=()=>e.jsxs(i,{children:[e.jsx(d,{asChild:!0,children:e.jsx(o,{variant:"primary",children:"View notice"})}),e.jsxs(u,{children:[e.jsxs(h,{children:[e.jsx(g,{children:"Scheduled maintenance"}),e.jsx(m,{children:"Our services will be unavailable on Sunday from 2:00 AM to 4:00 AM ET."})]}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"During this window, you may be unable to sign in or submit forms. No action is required on your part. Close this dialog when you are finished reading."})]})]});G.__docgenInfo={description:"",methods:[],displayName:"DialogInformationalOnly"};const te=`import { Button } from '@/components/Button';
import { Dialog, DialogContent, DialogTrigger } from '../src/Dialog';
import { DialogDescription } from '../src/DialogDescription';
import { DialogHeader } from '../src/DialogHeader';
import { DialogTitle } from '../src/DialogTitle';

export const DialogInformationalOnly = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="primary">View notice</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Scheduled maintenance</DialogTitle>
        <DialogDescription>
          Our services will be unavailable on Sunday from 2:00 AM to 4:00 AM ET.
        </DialogDescription>
      </DialogHeader>
      <p className="text-sm text-muted-foreground">
        During this window, you may be unable to sign in or submit forms. No action is required on
        your part. Close this dialog when you are finished reading.
      </p>
    </DialogContent>
  </Dialog>
);
`,ie=[{title:"What we collect",body:"We collect the information you enter in this application, such as your name, date of birth, address, phone number and email. We also collect details about your household, including the people who live with you, their income and any benefits they receive, along with the documents you upload to support your application."},{title:"Why we collect it",body:"The law that created this program requires us to confirm who you are, where you live and how much your household earns before we can approve benefits. Without this information, we cannot process your application."},{title:"How we use it",body:"We use your information to decide whether you qualify for the program, to work out the amount of any benefit, and to contact you about your application. We may also use it, without your name, to report on how the program is working."},{title:"Who we share it with",body:"We share your information with the agencies that verify income and identity, such as the state labor department and the Social Security Administration. We share it with other programs only when you ask us to. We do not sell it or share it for marketing."},{title:"How we protect it",body:"Your information is encrypted when it is sent and when it is stored. Only staff who need it to process your application can see it, and every time someone opens your record, we log who did it and when."},{title:"How long we keep it",body:"We keep your application for seven years after it closes, as federal records law requires. After that, we delete it, along with the documents you uploaded, unless a legal case or audit requires us to keep it longer."},{title:"If you do not give us information",body:"Most questions are required. If you leave one out, we may not be able to decide whether you qualify, or we may ask you for more information before we can. Questions marked optional do not affect your eligibility."},{title:"Children's information",body:"If children live in your household, we ask for their names, dates of birth and any income they have. We use this only to work out your household size and income, and we never contact children directly."},{title:"Using a shared device",body:"If you fill in this application on a shared or public computer, sign out when you finish and close the browser. Do not save your password in the browser, and delete any documents you downloaded."},{title:"Your rights",body:"You can ask to see the information we hold about you, and to correct anything that is wrong. You can also ask for a copy of your application. We will respond within 30 days."},{title:"Changes to this notice",body:"If we change how we handle your information, we will update this notice and tell you the next time you sign in. The date at the bottom of the notice shows when it last changed."},{title:"Questions",body:"If you have questions about this notice, or want to make a request, call or email the program office, Monday to Friday, 8:00 AM to 6:00 PM ET."}],J=()=>e.jsxs(i,{children:[e.jsx(d,{asChild:!0,children:e.jsx(o,{variant:"primary",children:"Review privacy notice"})}),e.jsxs(u,{children:[e.jsxs(h,{children:[e.jsx(g,{children:"Privacy notice"}),e.jsx(m,{children:"Read how we handle your information before you continue."})]}),e.jsx("div",{className:"space-y-4 text-sm",children:ie.map(t=>e.jsxs("section",{children:[e.jsx("h3",{className:"font-semibold",children:t.title}),e.jsx("p",{className:"text-muted-foreground",children:t.body})]},t.title))}),e.jsxs(p,{children:[e.jsx(y,{asChild:!0,children:e.jsx(o,{children:"Cancel"})}),e.jsx(o,{variant:"primary",children:"I agree"})]})]})]});J.__docgenInfo={description:"",methods:[],displayName:"DialogLongContent"};const ae=`import { Button } from '@/components/Button';
import { Dialog, DialogClose, DialogContent, DialogTrigger } from '../src/Dialog';
import { DialogDescription } from '../src/DialogDescription';
import { DialogFooter } from '../src/DialogFooter';
import { DialogHeader } from '../src/DialogHeader';
import { DialogTitle } from '../src/DialogTitle';

const sections = [
  {
    title: 'What we collect',
    body: 'We collect the information you enter in this application, such as your name, date of birth, address, phone number and email. We also collect details about your household, including the people who live with you, their income and any benefits they receive, along with the documents you upload to support your application.',
  },
  {
    title: 'Why we collect it',
    body: 'The law that created this program requires us to confirm who you are, where you live and how much your household earns before we can approve benefits. Without this information, we cannot process your application.',
  },
  {
    title: 'How we use it',
    body: 'We use your information to decide whether you qualify for the program, to work out the amount of any benefit, and to contact you about your application. We may also use it, without your name, to report on how the program is working.',
  },
  {
    title: 'Who we share it with',
    body: 'We share your information with the agencies that verify income and identity, such as the state labor department and the Social Security Administration. We share it with other programs only when you ask us to. We do not sell it or share it for marketing.',
  },
  {
    title: 'How we protect it',
    body: 'Your information is encrypted when it is sent and when it is stored. Only staff who need it to process your application can see it, and every time someone opens your record, we log who did it and when.',
  },
  {
    title: 'How long we keep it',
    body: 'We keep your application for seven years after it closes, as federal records law requires. After that, we delete it, along with the documents you uploaded, unless a legal case or audit requires us to keep it longer.',
  },
  {
    title: 'If you do not give us information',
    body: 'Most questions are required. If you leave one out, we may not be able to decide whether you qualify, or we may ask you for more information before we can. Questions marked optional do not affect your eligibility.',
  },
  {
    title: "Children's information",
    body: 'If children live in your household, we ask for their names, dates of birth and any income they have. We use this only to work out your household size and income, and we never contact children directly.',
  },
  {
    title: 'Using a shared device',
    body: 'If you fill in this application on a shared or public computer, sign out when you finish and close the browser. Do not save your password in the browser, and delete any documents you downloaded.',
  },
  {
    title: 'Your rights',
    body: 'You can ask to see the information we hold about you, and to correct anything that is wrong. You can also ask for a copy of your application. We will respond within 30 days.',
  },
  {
    title: 'Changes to this notice',
    body: 'If we change how we handle your information, we will update this notice and tell you the next time you sign in. The date at the bottom of the notice shows when it last changed.',
  },
  {
    title: 'Questions',
    body: 'If you have questions about this notice, or want to make a request, call or email the program office, Monday to Friday, 8:00 AM to 6:00 PM ET.',
  },
];

export const DialogLongContent = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="primary">Review privacy notice</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Privacy notice</DialogTitle>
        <DialogDescription>
          Read how we handle your information before you continue.
        </DialogDescription>
      </DialogHeader>
      <div className="space-y-4 text-sm">
        {sections.map(section => (
          <section key={section.title}>
            <h3 className="font-semibold">{section.title}</h3>
            <p className="text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button>Cancel</Button>
        </DialogClose>
        <Button variant="primary">I agree</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
`,re=[{label:"Apple",value:"apple"},{label:"Banana",value:"banana"},{label:"Cherry",value:"cherry"},{label:"Grape",value:"grape"}],K=()=>{const[t,Z]=$.useState("");return e.jsxs(i,{children:[e.jsx(d,{asChild:!0,children:e.jsx(o,{variant:"primary",children:"Open Dialog"})}),e.jsxs(u,{children:[e.jsxs(h,{children:[e.jsx(g,{children:"Choose a Fruit"}),e.jsx(m,{children:"Pick a fruit from the list, then save."})]}),e.jsx(ee,{options:re,placeholder:"Select a fruit...",value:t,onChange:Z}),e.jsx(p,{children:e.jsx(o,{type:"submit",variant:"primary",children:"Save"})})]})]})};K.__docgenInfo={description:"",methods:[],displayName:"DialogWithCombobox"};const ne=`import { Button } from '@/components/Button';
import { Combobox } from '@/components/Combobox';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '../src/Dialog';
import { DialogDescription } from '../src/DialogDescription';
import { DialogFooter } from '../src/DialogFooter';
import { DialogHeader } from '../src/DialogHeader';
import { DialogTitle } from '../src/DialogTitle';

const fruits = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Grape', value: 'grape' },
];

export const DialogWithCombobox = () => {
  const [value, setValue] = useState('');

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="primary">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose a Fruit</DialogTitle>
          <DialogDescription>Pick a fruit from the list, then save.</DialogDescription>
        </DialogHeader>
        <Combobox
          options={fruits}
          placeholder="Select a fruit..."
          value={value}
          onChange={setValue}
        />
        <DialogFooter>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
`,X=()=>e.jsxs(i,{children:[e.jsx(d,{asChild:!0,children:e.jsx(o,{variant:"danger",children:"Delete Account"})}),e.jsxs(u,{role:"alertdialog",children:[e.jsxs(h,{children:[e.jsx(g,{children:"Are you sure?"}),e.jsx(m,{children:"This action cannot be undone. This will permanently delete your account and remove your data from our servers."})]}),e.jsxs(p,{children:[e.jsx(y,{asChild:!0,children:e.jsx(o,{children:"Cancel"})}),e.jsx(o,{variant:"danger",children:"Delete Account"})]})]})]});X.__docgenInfo={description:"",methods:[],displayName:"DialogWithDestructiveAction"};const se=`import { Button } from '@/components/Button';
import { Dialog, DialogClose, DialogContent, DialogTrigger } from '../src/Dialog';
import { DialogDescription } from '../src/DialogDescription';
import { DialogFooter } from '../src/DialogFooter';
import { DialogHeader } from '../src/DialogHeader';
import { DialogTitle } from '../src/DialogTitle';

export const DialogWithDestructiveAction = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="danger">Delete Account</Button>
    </DialogTrigger>
    <DialogContent role="alertdialog">
      <DialogHeader>
        <DialogTitle>Are you sure?</DialogTitle>
        <DialogDescription>
          This action cannot be undone. This will permanently delete your account and remove your
          data from our servers.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose asChild>
          <Button>Cancel</Button>
        </DialogClose>
        <Button variant="danger">Delete Account</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
`,le={title:"Overlays & Feedback/Dialog",component:i,parameters:{},argTypes:{open:{control:!1},defaultOpen:{control:!1},modal:{control:"boolean"}}},a={args:{modal:!0},render:t=>e.jsxs(i,{...t,children:[e.jsx(d,{asChild:!0,children:e.jsx(o,{variant:"primary",children:"Open Dialog"})}),e.jsxs(u,{children:[e.jsxs(h,{children:[e.jsx(g,{children:"Publish changes"}),e.jsx(m,{children:"Your changes will be visible to everyone."})]}),e.jsxs(p,{children:[e.jsx(y,{asChild:!0,children:e.jsx(o,{children:"Cancel"})}),e.jsx(y,{asChild:!0,children:e.jsx(o,{variant:"primary",children:"Publish"})})]})]})]})},r={render:()=>e.jsx(z,{}),parameters:{docs:{source:{code:oe}}}},n={render:()=>e.jsx(X,{}),parameters:{docs:{source:{code:se}}}},s={render:()=>e.jsx(G,{}),parameters:{docs:{source:{code:te}}}},l={render:()=>e.jsx(J,{}),parameters:{docs:{source:{code:ae}}}},c={render:()=>e.jsx(K,{}),parameters:{docs:{source:{code:ne}}}};var D,f,b,w,x;a.parameters={...a.parameters,docs:{...(D=a.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    modal: true
  },
  render: args => <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="primary">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Publish changes</DialogTitle>
          <DialogDescription>Your changes will be visible to everyone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="primary">Publish</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(b=(f=a.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:`Use the controls to try each option. The docs page shows it under "Try it"; keep it the
first story, since the Examples section skips the first one.`,...(x=(w=a.parameters)==null?void 0:w.docs)==null?void 0:x.description}}};var v,C,j,T,k;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <DialogDefault />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault
      }
    }
  }
}`,...(j=(C=r.parameters)==null?void 0:C.docs)==null?void 0:j.source},description:{story:`The default dialog with a form layout.
Demonstrates a typical dialog with header, content, and footer sections. A click on the
backdrop doesn't close it (\`closeOnOutsideClick={false}\`), so a stray click can't lose what
the user typed.`,...(k=(T=r.parameters)==null?void 0:T.docs)==null?void 0:k.description}}};var W,B,A,N,H;n.parameters={...n.parameters,docs:{...(W=n.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <DialogWithDestructiveAction />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithDestructiveAction
      }
    }
  }
}`,...(A=(B=n.parameters)==null?void 0:B.docs)==null?void 0:A.source},description:{story:`A dialog with destructive action.
Shows a confirmation dialog with both cancel and destructive actions. It's an alert dialog
(\`role="alertdialog"\`), so a click on the backdrop doesn't close it: users answer with a button,
Escape or the close button.`,...(H=(N=n.parameters)==null?void 0:N.docs)==null?void 0:H.description}}};var O,F,I,S,q;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <DialogInformationalOnly />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeInformationalOnly
      }
    }
  }
}`,...(I=(F=s.parameters)==null?void 0:F.docs)==null?void 0:I.source},description:{story:`An informational dialog with no focusable content other than the close button.
When opened, focus moves to the close button, as in every dialog.`,...(q=(S=s.parameters)==null?void 0:S.docs)==null?void 0:q.description}}};var P,_,M,E,Y;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => <DialogLongContent />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeLongContent
      }
    }
  }
}`,...(M=(_=l.parameters)==null?void 0:_.docs)==null?void 0:M.source},description:{story:`A dialog with more content than fits on most screens.
When the dialog is taller than the window, it stops 1rem from the top and bottom and scrolls.
The title, close button and footer buttons scroll with the content.`,...(Y=(E=l.parameters)==null?void 0:E.docs)==null?void 0:Y.description}}};var L,R,U,V,Q;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <DialogWithCombobox />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithCombobox
      }
    }
  }
}`,...(U=(R=c.parameters)==null?void 0:R.docs)==null?void 0:U.source},description:{story:`A dialog containing a Combobox.
The Combobox dropdown renders outside the dialog, yet its options stay clickable even though
a modal dialog disables pointer events on the rest of the page.`,...(Q=(V=c.parameters)==null?void 0:V.docs)==null?void 0:Q.description}}};const ce=["Playground","Default","WithDestructiveAction","InformationalOnly","LongContent","WithCombobox"],pe=Object.freeze(Object.defineProperty({__proto__:null,Default:r,InformationalOnly:s,LongContent:l,Playground:a,WithCombobox:c,WithDestructiveAction:n,__namedExportsOrder:ce,default:le},Symbol.toStringTag,{value:"Module"}));export{pe as D,a as P};

import { Button } from '@/components/Button';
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

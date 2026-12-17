import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it } from 'vitest';
import { useComposedTriggerLabel } from './useComposedTriggerLabel';

type TriggerProps = {
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  as?: 'button' | 'div';
};

const Trigger = ({ as = 'button', ...props }: TriggerProps) => {
  const ref = useRef<HTMLButtonElement & HTMLDivElement>(null);
  const labelling = useComposedTriggerLabel(ref, props);
  const children = (
    <>
      <span id={labelling.valueId}>March 14, 2024</span>
      {labelling.labelText ? (
        <span hidden id={labelling.labelTextId}>
          {labelling.labelText}
        </span>
      ) : null}
    </>
  );
  return as === 'div' ? (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      {...props}
      aria-labelledby={labelling['aria-labelledby']}
    >
      {children}
    </div>
  ) : (
    <button ref={ref} type="button" {...props} aria-labelledby={labelling['aria-labelledby']}>
      {children}
    </button>
  );
};

describe('useComposedTriggerLabel', () => {
  it('leaves the name to the content when there is no label', () => {
    render(<Trigger />);
    const trigger = screen.getByRole('button');
    expect(trigger).not.toHaveAttribute('aria-labelledby');
    expect(trigger).toHaveAccessibleName('March 14, 2024');
  });

  it('reads a <label for> and then the value', () => {
    render(
      <>
        <label htmlFor="start" id="start-label">
          Start date
        </label>
        <Trigger id="start" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date March 14, 2024');
  });

  it("copies the text of a label with no id, and doesn't add one", () => {
    render(
      <>
        <label htmlFor="start">Start date</label>
        <Trigger id="start" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date March 14, 2024');
    expect(screen.getByText('Start date', { selector: 'label' })).not.toHaveAttribute('id');
  });

  it('reads an aria-label and then the value', () => {
    render(<Trigger aria-label="Start date" />);
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date March 14, 2024');
  });

  it('reads the value once when aria-labelledby also points at the trigger', () => {
    render(
      <>
        <label htmlFor="start" id="start-label">
          Start date
        </label>
        <Trigger aria-labelledby="start-label start" id="start" />
      </>,
    );
    const trigger = screen.getByRole('button');
    expect(trigger).toHaveAttribute('aria-labelledby', expect.not.stringContaining('start '));
    expect(trigger).toHaveAccessibleName('Start date March 14, 2024');
  });

  it('reads a label once when aria-labelledby points at the associated label', () => {
    render(
      <>
        <label htmlFor="start" id="start-label">
          Start date
        </label>
        <Trigger aria-labelledby="start-label" id="start" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date March 14, 2024');
  });

  it('reads aria-labelledby before an associated label', () => {
    render(
      <>
        <span id="section">Travel</span>
        <label htmlFor="start" id="start-label">
          Start date
        </label>
        <Trigger aria-labelledby="section" id="start" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName('Travel Start date March 14, 2024');
  });

  it('finds a <label for> pointing at a div trigger by its id', () => {
    render(
      <>
        <label htmlFor="topics" id="topics-label">
          Topics
        </label>
        <Trigger as="div" id="topics" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName('Topics March 14, 2024');
  });

  it('finds the labels again when the id changes', () => {
    const { rerender } = render(
      <>
        <label htmlFor="start" id="start-label">
          Start date
        </label>
        <label htmlFor="end" id="end-label">
          End date
        </label>
        <Trigger id="start" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date March 14, 2024');

    rerender(
      <>
        <label htmlFor="start" id="start-label">
          Start date
        </label>
        <label htmlFor="end" id="end-label">
          End date
        </label>
        <Trigger id="end" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName('End date March 14, 2024');
  });
});

// The call form from 1.15.0 to 1.27.0: (triggerRef, valueId, options) returning a string.
type LegacyTriggerProps = {
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
};

const LegacyTrigger = ({ id, ...options }: LegacyTriggerProps) => {
  const ref = useRef<HTMLButtonElement>(null);
  const labelledBy = useComposedTriggerLabel(ref, 'value', options);
  return (
    <button ref={ref} id={id} type="button" {...options} aria-labelledby={labelledBy}>
      <span id="value">March 14, 2024</span>
    </button>
  );
};

describe('useComposedTriggerLabel, called as in 1.27.0', () => {
  it('leaves the name to the content when there is no label', () => {
    render(<LegacyTrigger />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-labelledby');
    expect(screen.getByRole('button')).toHaveAccessibleName('March 14, 2024');
  });

  it('returns the label ids and then the value id', () => {
    render(
      <>
        <label htmlFor="start" id="start-label">
          Start date
        </label>
        <LegacyTrigger id="start" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAttribute('aria-labelledby', 'start-label value');
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date March 14, 2024');
  });

  it('gives a label with no id one', () => {
    render(
      <>
        <label htmlFor="start">Start date</label>
        <LegacyTrigger id="start" />
      </>,
    );
    expect(screen.getByText('Start date')).toHaveAttribute('id', 'value-label-0');
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date March 14, 2024');
  });

  it('appends the value id to a passed aria-labelledby, as given', () => {
    render(
      <>
        <span id="section">Travel</span>
        <LegacyTrigger aria-labelledby="section" />
      </>,
    );
    expect(screen.getByRole('button')).toHaveAttribute('aria-labelledby', 'section value');
  });

  it('returns undefined with an aria-label, which then names the trigger on its own', () => {
    render(<LegacyTrigger aria-label="Start date" />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-labelledby');
    expect(screen.getByRole('button')).toHaveAccessibleName('Start date');
  });
});

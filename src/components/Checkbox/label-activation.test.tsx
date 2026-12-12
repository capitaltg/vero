import { Checkbox } from '@/components/Checkbox';
import { Radio } from '@/components/Radio';
import { RadioGroup } from '@/components/RadioGroup';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

function ControlledCheckbox() {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      description="Required to continue"
      isChecked={checked}
      label="Accept terms"
      onCheckedChange={setChecked}
    />
  );
}

describe('default choice labels', () => {
  it('toggles a checkbox by its label and description without an explicit id', async () => {
    const user = userEvent.setup();
    render(<ControlledCheckbox />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });

    await user.click(screen.getByText('Accept terms'));
    expect(checkbox).toBeChecked();

    await user.click(screen.getByText('Required to continue'));
    expect(checkbox).not.toBeChecked();
  });

  it('selects a child radio by its label without an explicit id', async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup aria-label="Delivery method">
        <Radio label="Pickup" value="pickup" />
      </RadioGroup>,
    );

    const radio = screen.getByRole('radio', { name: 'Pickup' });
    await user.click(screen.getByText('Pickup'));
    expect(radio).toBeChecked();
  });

  it('preserves an explicit control id', () => {
    render(<Checkbox id="opt-in" label="Opt in" />);
    expect(screen.getByRole('checkbox', { name: 'Opt in' })).toHaveAttribute('id', 'opt-in');
    expect(screen.getByText('Opt in')).toHaveAttribute('for', 'opt-in');
  });
});

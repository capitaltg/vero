import { useState } from 'react';
import { RadioGroup } from '../src/RadioGroup';

const shippingOptions = [
  { value: 'standard', label: 'Standard', description: '5 to 7 business days' },
  {
    value: 'overnight',
    label: 'Overnight',
    description: 'Not available for this address',
    isDisabled: true,
  },
  { value: 'express', label: 'Express', description: '2 business days' },
];

export const RadioGroupWithDisabledOption = () => {
  const [value, setValue] = useState('standard');
  return (
    <div className="space-y-4">
      <RadioGroup
        aria-label="Shipping speed"
        options={shippingOptions}
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">Selected value: {value}</p>
    </div>
  );
};

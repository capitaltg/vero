import { useState } from 'react';
import { Button } from '../../Button';
import { FormItem } from '../../FormItem';
import { Combobox } from '../src/Combobox';

const options = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
];

export const ComboboxWithNativeValidation = () => {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState<string>();

  return (
    <form
      className="max-w-xs space-y-4"
      onSubmit={event => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('framework')));
      }}
    >
      <FormItem isRequired label="Framework">
        <Combobox
          required
          id="framework-native-validation"
          name="framework"
          options={options}
          value={value}
          onChange={setValue}
        />
      </FormItem>
      <Button type="submit" variant="primary">
        Save
      </Button>
      <p className="text-sm text-muted-foreground" role="status">
        {submitted ? `Saved: ${submitted}` : 'No submission yet'}
      </p>
    </form>
  );
};

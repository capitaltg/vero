import { FormItem } from '../../FormItem';
import { DateInput } from '../src/DateInput';

export const DateInputDisabled = () => (
  <div className="max-w-xs">
    <FormItem
      hintText="Set by your account manager. Contact them to change it."
      label="Renewal date"
    >
      <DateInput isDisabled id="renewal-date" value={new Date(2025, 8, 30)} onChange={() => {}} />
    </FormItem>
  </div>
);

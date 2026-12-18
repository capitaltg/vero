import { useState } from 'react';
import { MultiSelect } from '../src/MultiSelect';
import { MultiSelectProps } from '../types';

const options = [
  { value: 'NZ', label: 'New Zealand' },
  { value: 'PG', label: 'Papua New Guinea' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'US', label: 'United States' },
  { value: 'MX', label: 'Mexico' },
];

/**
 * Matches the start of any word in the label, ignoring case, and lists labels that start
 * with the search first. The value isn't searched. `keywords` holds the option's label.
 */
const filterByWordStart = (_value: string, search: string, keywords?: string[]) => {
  const s = search.toLowerCase().trim();
  if (s.length === 0) return 1;
  const label = (keywords?.[0] ?? '').toLowerCase();
  if (label.startsWith(s)) return 2;
  return label.split(/\s+/).some(word => word.startsWith(s)) ? 1 : 0;
};

export const MultiSelectCustomFilter = ({
  value: initialValue = [],
  ...args
}: Partial<MultiSelectProps>) => {
  const [value, setValue] = useState<string[]>(initialValue);
  return (
    <div className="space-y-4">
      <MultiSelect
        {...args}
        filter={filterByWordStart}
        options={options}
        placeholder="Select countries..."
        searchPlaceholder="Search country names..."
        value={value}
        onChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Selected values: {value.length > 0 ? value.join(', ') : 'none'}
      </p>
      <p className="text-sm text-muted-foreground">
        This example uses a custom filter that matches the start of any word in the label. Try
        &quot;new&quot;: New Zealand comes first, then Papua New Guinea. &quot;ing&quot; finds
        nothing, though the default filter would find United Kingdom, and codes such as
        &quot;us&quot; aren&apos;t searched.
      </p>
    </div>
  );
};

/**
 * Matches an option when its value or any of its keywords contains the search, ignoring case.
 * Pass the option's label as a keyword (`<CommandItem keywords={[label]}>`) so users can
 * search by what they see. Used by Combobox and MultiSelect.
 */
export function labelAndValueFilter(value: string, search: string, keywords?: string[]): number {
  const s = search.toLowerCase().trim();
  if (s.length === 0) return 1;
  if (value.toLowerCase().includes(s)) return 1;
  const kws = keywords ?? [];
  if (kws.some(kw => String(kw).toLowerCase().includes(s))) return 1;
  return 0;
}

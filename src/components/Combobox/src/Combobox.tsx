import { Button } from '@/components/Button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/Command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/Popover';
import { FormValueInput } from '@/components/internal/FormValueInput';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import { Check, ChevronsUpDown } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { ComboboxProps } from '../types';

/** Default filter: case-insensitive substring match on label and value (like Autocomplete). */
function defaultFilter(value: string, search: string, keywords?: string[]): number {
  const s = search.toLowerCase().trim();
  if (s.length === 0) return 1;
  if (value.toLowerCase().includes(s)) return 1;
  const kws = keywords ?? [];
  if (kws.some(kw => String(kw).toLowerCase().includes(s))) return 1;
  return 0;
}

/**
 * A searchable single-select: a button that opens a popover with a search field and a list
 * of options. The trigger is a `<button>` with `aria-expanded`, so a `Label` or `FormItem`
 * label can name it through its `id`.
 */
const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = 'Select an item...',
      searchPlaceholder = 'Search items...',
      emptyMessage = 'No items found',
      filter,
      className,
      listClassName,
      popoverClassName,
      zIndex,
      isDisabled = false,
      name,
      required,
      autoFocus,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const composedRef = useComposedRefs(ref, triggerRef);
    const validatesSelection = required === true && !isDisabled;
    const resolvedZIndex = getZIndex('dropdown', zIndex);

    return (
      <div className="vero-combobox relative">
        <FormValueInput
          controlRef={triggerRef}
          name={name}
          required={validatesSelection}
          value={value}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              ref={composedRef}
              aria-expanded={open}
              autoFocus={autoFocus}
              className={cn(
                'w-full justify-between px-3',
                !value && 'text-muted-foreground',
                className,
              )}
              data-component="combobox"
              isDisabled={isDisabled}
              variant="input"
              {...props}
            >
              <span className="min-w-0 truncate">
                {value ? options.find(option => option.value === value)?.label : placeholder}
              </span>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className={cn('min-w-[--radix-popover-trigger-width] px-0 py-0', popoverClassName)}
            zIndex={resolvedZIndex}
          >
            <Command filter={filter ?? defaultFilter}>
              <CommandInput placeholder={searchPlaceholder} />
              <CommandList className={cn('max-h-[16.5rem] overflow-y-auto', listClassName)}>
                <CommandEmpty>{emptyMessage}</CommandEmpty>
                <CommandGroup>
                  {options.map(option => (
                    <CommandItem
                      key={option.value}
                      keywords={[option.label]}
                      value={option.value}
                      onSelect={(currentValue: string) => {
                        onChange(currentValue === value ? '' : currentValue);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          'mr-2 h-4 w-4 shrink-0',
                          value === option.value ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                      {option.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    );
  },
);
Combobox.displayName = 'Combobox';

export { Combobox };

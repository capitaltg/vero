import { Button } from '@/components/Button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/Command';
import { labelAndValueFilter } from '@/components/Command/src/filter';
import { FormValueInput } from '@/components/internal/FormValueInput';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/Popover';
import { useComposedTriggerLabel } from '@/hooks';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import { Check, ChevronsUpDown } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { ComboboxProps } from '../types';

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
    const resolvedZIndex = getZIndex('dropdown', zIndex);

    // Compose the trigger's accessible name from its associated label (e.g. from FormItem)
    // plus the displayed value, so screen readers read back the current selection instead
    // of only the field label. See useComposedTriggerLabel for the full rationale.
    const triggerRef = useRef<HTMLButtonElement>(null);
    const composedRef = useComposedRefs(ref, triggerRef);
    const labelling = useComposedTriggerLabel(triggerRef, {
      id: props.id,
      'aria-label': props['aria-label'],
      'aria-labelledby': props['aria-labelledby'],
    });

    // The outer element carries the `vero-combobox` class, as on DatePicker. It's positioned so
    // the input the browser checks for `required` can sit over the trigger. `className`, `ref`
    // and `data-component` stay on the trigger.
    return (
      <div className="vero-combobox relative">
        <FormValueInput controlRef={triggerRef} name={name} required={required} value={value} />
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
              aria-labelledby={labelling['aria-labelledby']}
            >
              <span className="min-w-0 truncate" id={labelling.valueId}>
                {value ? options.find(option => option.value === value)?.label : placeholder}
              </span>
              {labelling.labelText ? (
                <span hidden id={labelling.labelTextId}>
                  {labelling.labelText}
                </span>
              ) : null}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className={cn('min-w-[--radix-popover-trigger-width] px-0 py-0', popoverClassName)}
            zIndex={resolvedZIndex}
          >
            <Command filter={filter ?? labelAndValueFilter}>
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

import { Button } from '@/components/Button';
import { useComposedTriggerLabel } from '@/hooks';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import { Check, ChevronsUpDown, X } from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '../../Command';
import { labelAndValueFilter } from '../../Command/src/filter';
import { Popover, PopoverContent, PopoverTrigger } from '../../Popover';
import { MultiSelectProps } from '../types';

/**
 * A searchable multi-select: a trigger showing the selected options as removable chips,
 * which opens a popover with a search field and a list of options. The search matches each
 * option's label and `value`, ignoring case, unless you pass a `filter`. The trigger is a
 * `<button>`. Give it an `id` and point a `FormItem` or `<label htmlFor>` at it, and its name
 * is the label and then the chosen options.
 */
const MultiSelect = React.forwardRef<HTMLButtonElement, MultiSelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = 'Select items...',
      searchPlaceholder = 'Search items...',
      emptyMessage = 'No items found',
      filter,
      className,
      style,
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
    const selectedLabels = value.map(v => options.find(opt => opt.value === v)?.label || v);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const composedRef = useComposedRefs(ref, triggerRef);
    const removeButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const wrapperPointerDown = useRef<Event | null>(null);

    // The remove buttons sit outside the trigger, so to the popover a click on one, and the
    // focus that follows, is an interaction outside it. Keep the list open, as it stayed when
    // the chips were inside the trigger. Radix reports a click only once it ends, after the
    // chip and its button are gone, so a pointer press is matched to the one that started in
    // the wrapper rather than by where its target is now.
    const keepOpenForChips = useCallback((event: CustomEvent<{ originalEvent: Event }>) => {
      const startedInWrapper = event.detail.originalEvent === wrapperPointerDown.current;
      const isInWrapper =
        event.target instanceof Node && wrapperRef.current?.contains(event.target);
      if (startedInWrapper || isInWrapper) event.preventDefault();
    }, []);

    // Name the trigger with its label and then the chosen options. The chips sit outside the
    // trigger, so the options are read from a hidden list of their labels. With no label at
    // all, the name is that list. See useComposedTriggerLabel.
    const labelling = useComposedTriggerLabel(triggerRef, {
      id: props.id,
      'aria-label': props['aria-label'],
      'aria-labelledby': props['aria-labelledby'],
    });

    // Handle autoFocus
    useEffect(() => {
      if (autoFocus && triggerRef.current) {
        triggerRef.current.focus();
      }
    }, [autoFocus]);

    // Remove a chip and shift focus to adjacent chip or trigger
    const handleRemove = useCallback(
      (index: number) => {
        if (isDisabled) return;
        const newValue = value.filter((_, i) => i !== index);
        onChange(newValue);
        // Defer focus until after React re-renders the chip list
        requestAnimationFrame(() => {
          if (newValue.length === 0) {
            triggerRef.current?.focus();
          } else if (index < newValue.length) {
            // A chip still exists at the same position (next chip shifted here)
            removeButtonRefs.current[index]?.focus();
          } else {
            // Removed the last chip; focus the new last chip
            removeButtonRefs.current[newValue.length - 1]?.focus();
          }
        });
      },
      [isDisabled, value, onChange],
    );

    // Close popover on Escape or Tab while focus is inside the dropdown
    const handleCommandKeyDown = useCallback((evt: React.KeyboardEvent<HTMLDivElement>) => {
      if (evt.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      } else if (evt.key === 'Tab') {
        // Close popover but allow Tab to move focus naturally
        setOpen(false);
      }
    }, []);

    // The chips sit over the trigger rather than inside it, because a <button> can't contain
    // the chips' remove buttons, as Autocomplete's clear button sits beside its trigger. They
    // share the trigger's grid cell, so the trigger grows with them, and have the trigger's
    // border and padding, so they're laid out where they'd be inside it. Clicks on a chip go
    // through to the trigger; only the remove buttons take them.
    const renderChips = () => (
      <div
        className="pointer-events-none relative col-start-1 row-start-1 flex border
          border-transparent py-1.5 pl-3 pr-9 text-sm font-normal"
      >
        <div className="flex flex-1 flex-wrap gap-1 whitespace-nowrap">
          {selectedLabels.map((label, index) => (
            <div
              key={value[index]}
              className="flex items-center gap-1 rounded-sm bg-secondary px-2 py-0.5 text-sm
                text-secondary-foreground"
            >
              {label}
              {/* A disabled multi-select's value can't change, so its chips have no remove
                  button: nothing looks removable, and nothing extra is in the tab order. */}
              {isDisabled ? null : (
                <button
                  ref={el => {
                    removeButtonRefs.current[index] = el;
                  }}
                  aria-label={`Remove ${label}`}
                  className="pointer-events-auto ml-0.5 rounded-full opacity-50 transition-opacity
                    hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2
                    focus:ring-primary-400 focus:ring-offset-1"
                  type="button"
                  onClick={() => handleRemove(index)}
                >
                  <X className="h-3 w-3" strokeWidth={3} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );

    // The outer element carries the `vero-multi-select` class and `className`, and holds the
    // trigger and the chips in one grid cell, as Autocomplete's outer element holds its trigger
    // and clear button. `ref`, `data-component` and other props go on the trigger. While
    // disabled, the outer element is faded as a whole, as the trigger was when the chips were
    // inside it, rather than fading the trigger and the chips separately.
    return (
      <>
        {name || required ? (
          <input name={name} required={required} type="hidden" value={value.join(',')} />
        ) : null}
        <div
          ref={wrapperRef}
          className={cn(
            'vero-multi-select',
            // One column that can shrink, so a long chip label can't stretch the trigger past
            // the wrapper.
            'group/multi-select relative grid w-full grid-cols-[minmax(0,1fr)]',
            isDisabled && 'opacity-50',
            className,
          )}
          style={style}
          onPointerDownCapture={event => {
            wrapperPointerDown.current = event.nativeEvent;
          }}
        >
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                ref={composedRef}
                aria-expanded={open}
                aria-haspopup="listbox"
                className={cn(
                  `col-start-1 row-start-1 flex h-auto min-h-[2.5rem] w-full items-stretch
                  justify-between px-3 py-1.5 aria-disabled:opacity-100`,
                  // Keep the hover color while the pointer is on a remove button, as when the
                  // chips were inside the trigger.
                  !isDisabled &&
                    `group-hover/multi-select:bg-accent
                    group-hover/multi-select:text-accent-foreground`,
                )}
                data-component="multi-select"
                isDisabled={isDisabled}
                variant="input"
                {...props}
                aria-labelledby={labelling['aria-labelledby'] ?? labelling.valueId}
                // Always a plain button, so a `type` or `form` attribute passed in can't make the
                // trigger submit a form.
                type="button"
              >
                <span className="flex flex-1 text-left">
                  {value.length === 0 ? (
                    <span className="self-center text-muted-foreground" id={labelling.valueId}>
                      {placeholder}
                    </span>
                  ) : (
                    <span hidden id={labelling.valueId}>
                      {selectedLabels.join(', ')}
                    </span>
                  )}
                </span>
                {labelling.labelText ? (
                  <span hidden id={labelling.labelTextId}>
                    {labelling.labelText}
                  </span>
                ) : null}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 self-center opacity-50" />
              </Button>
            </PopoverTrigger>
            {value.length > 0 ? renderChips() : null}
            <PopoverContent
              align="start"
              className={cn('min-w-[--radix-popover-trigger-width] px-0 py-0', popoverClassName)}
              zIndex={resolvedZIndex}
              onInteractOutside={keepOpenForChips}
            >
              <Command filter={filter ?? labelAndValueFilter} onKeyDown={handleCommandKeyDown}>
                <CommandInput placeholder={searchPlaceholder} />
                <CommandList className={cn('max-h-[16.5rem] overflow-y-auto', listClassName)}>
                  <CommandEmpty>{emptyMessage}</CommandEmpty>
                  <CommandGroup>
                    {options.map(option => (
                      <CommandItem
                        key={option.value}
                        keywords={[option.label]}
                        value={option.value}
                        onSelect={() => {
                          onChange(
                            value.includes(option.value)
                              ? value.filter(v => v !== option.value)
                              : [...value, option.value],
                          );
                        }}
                      >
                        <div className="flex items-center">
                          <div
                            className={cn(
                              `mr-2 flex h-4 w-4 items-center justify-center rounded-sm border
                              border-primary-400`,
                              value.includes(option.value)
                                ? 'bg-primary-400 text-white'
                                : 'opacity-50',
                            )}
                          >
                            {value.includes(option.value) ? (
                              <Check className="h-3 w-3" strokeWidth={3} />
                            ) : null}
                          </div>
                          {option.label}
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      </>
    );
  },
);
MultiSelect.displayName = 'MultiSelect';

export { MultiSelect };

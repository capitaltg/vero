import { useDisabledInput } from '@/components/internal/useDisabledInput';
import { useAriaDisabled } from '@/hooks';
import { styles } from '@/lib/styles';
import { cn } from '@/lib/utils';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import * as React from 'react';
import { InputProps } from '../types';

const TEXT_TYPES = new Set(['text', 'search', 'tel', 'url', 'email', 'password']);

/**
 * A single-line text field: a styled `<input>` that takes the usual input attributes. It
 * has no label of its own, so wrap it in a `FormItem`, point a `Label` at its `id`, or
 * give it an `aria-label`.
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, transform = 'none', isDisabled = false, onChange, ...props }, ref) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const composedRef = useComposedRefs(ref, inputRef);
    useDisabledInput(inputRef, isDisabled);
    const disabledProps = useAriaDisabled({
      isDisabled,
      isTextField: TEXT_TYPES.has(type?.toLowerCase() || 'text'),
    });

    const handleChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
      let value = evt.target.value;
      const transforms = Array.isArray(transform) ? transform : [transform];

      transforms.forEach(t => {
        switch (t) {
          case 'uppercase':
            value = value.toUpperCase();
            break;
          case 'lowercase':
            value = value.toLowerCase();
            break;
          case 'trim':
            value = value.trim();
            break;
          default:
            break;
        }
      });

      // Update the input value directly for immediate feedback
      evt.target.value = value;

      // Call the onChange callback if it exists
      if (!onChange) return;
      onChange(evt);
    };

    return (
      <input
        ref={composedRef}
        className={cn('vero-input', styles.input, className)}
        type={type}
        onChange={handleChange}
        {...props}
        {...disabledProps}
      />
    );
  },
);
Input.displayName = 'Input';

export { Input };

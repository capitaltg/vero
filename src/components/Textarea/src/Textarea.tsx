import { useDisabledInput } from '@/components/internal/useDisabledInput';
import { useAriaDisabled } from '@/hooks';
import { styles } from '@/lib/styles';
import { cn } from '@/lib/utils';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import React, { useEffect, useRef } from 'react';
import { TextareaProps } from '../types';

/**
 * A multi-line text field: a styled `<textarea>` that takes the usual textarea attributes.
 * It has no label of its own, so wrap it in a `FormItem`, point a `Label` at its `id`, or
 * give it an `aria-label`.
 */
const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, isDisabled = false, isGrowable = false, ...props }, ref) => {
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const composedRef = useComposedRefs(ref, textareaRef);
    useDisabledInput(textareaRef, isDisabled);
    const disabledProps = useAriaDisabled({ isDisabled, isTextField: true });

    /**
     * TODO: remove this once CSS `field-sizing: content` becomes ratified
     * and widely supported
     * ref: https://caniuse.com/?search=field-sizing
     */
    useEffect(() => {
      if (isGrowable && textareaRef.current) {
        const textarea = textareaRef.current;
        const adjustHeight = () => {
          textarea.style.height = 'auto';
          textarea.style.height = `${textarea.scrollHeight}px`;
        };

        textarea.addEventListener('input', adjustHeight);
        adjustHeight(); // Initial adjustment

        return () => textarea.removeEventListener('input', adjustHeight);
      }
    }, [isGrowable]);

    return (
      <textarea
        ref={composedRef}
        className={cn(
          'vero-textarea',
          styles.input,
          'min-h-[5rem]',
          isGrowable && 'resize-none overflow-hidden',
          className,
        )}
        {...props}
        {...disabledProps}
      />
    );
  },
);
Textarea.displayName = 'Textarea';

export { Textarea };

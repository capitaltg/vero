import { useEffect, type RefObject } from 'react';

/**
 * Block edits without a keydown, such as dictation. Use native beforeinput because React's
 * onBeforeInput doesn't expose every edit. Native readOnly can also block caret movement.
 */
export function useDisabledInput(
  ref: RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  isDisabled: boolean,
) {
  useEffect(() => {
    const field = ref.current;
    if (!field || !isDisabled) return;

    // Some composition events can't be canceled. Restore the value before React sees the edit.
    let previousValue: string | undefined;
    const blockEdit = (event: Event) => {
      if (event.cancelable) event.preventDefault();
      else previousValue = field.value;
      event.stopPropagation();
    };
    const restoreValue = (event: Event) => {
      if (previousValue === undefined) return;
      field.value = previousValue;
      previousValue = undefined;
      event.stopPropagation();
    };

    field.addEventListener('beforeinput', blockEdit);
    field.addEventListener('input', restoreValue);
    return () => {
      field.removeEventListener('beforeinput', blockEdit);
      field.removeEventListener('input', restoreValue);
    };
  }, [ref, isDisabled]);
}

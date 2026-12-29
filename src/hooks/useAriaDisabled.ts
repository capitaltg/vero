import { useCallback } from 'react';
import { UseAriaDisabledOptions, UseAriaDisabledReturn } from './types';

/**
 * Hook for handling disabled state in interactive components.
 *
 * Provides accessibility-friendly disabled behavior that:
 *   - Keeps elements focusable via keyboard (Tab navigation)
 *   - Prevents mouse and touch interactions when disabled
 *   - Uses aria-disabled for screen reader compatibility
 *   - Blocks text input, cut, paste and drag/drop when disabled
 *   - Allows focus events to maintain keyboard navigation accessibility
 *   - With `allowNavigationKeys`, lets the arrow keys, Home and End through, so focus can
 *     move on from a disabled radio or tab
 *
 * @param options - Configuration options
 * @returns Event handlers and ARIA attributes for disabled state
 */
const NAVIGATION_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End']);

export function useAriaDisabled({
  isDisabled = false,
  allowNavigationKeys = false,
  isTextField = false,
}: UseAriaDisabledOptions = {}): UseAriaDisabledReturn {
  const handleMouseEvent = useCallback(
    (evt: React.MouseEvent) => {
      if (isDisabled) {
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled],
  );

  const handleTouchEvent = useCallback(
    (evt: React.TouchEvent) => {
      if (isDisabled) {
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled],
  );

  const handlePointerEvent = useCallback(
    (evt: React.PointerEvent) => {
      if (isDisabled) {
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled],
  );

  const handleKeyboardEvent = useCallback(
    (evt: React.KeyboardEvent) => {
      if (isDisabled) {
        // Allow Tab and Shift+Tab for keyboard navigation
        if (evt.key === 'Tab') {
          return;
        }
        // Allow Escape for closing modals/dropdowns
        if (evt.key === 'Escape') {
          return;
        }
        // Move focus in a radio/tab group or the caret in a text field.
        if ((allowNavigationKeys || isTextField) && NAVIGATION_KEYS.has(evt.key)) {
          return;
        }
        if (isTextField) {
          if (evt.key === 'PageUp' || evt.key === 'PageDown') return;
          if ((evt.ctrlKey || evt.metaKey) && ['a', 'c'].includes(evt.key.toLowerCase())) return;
        }
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled, allowNavigationKeys, isTextField],
  );

  const handleFormEvent = useCallback(
    (evt: React.FormEvent) => {
      if (isDisabled) {
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled],
  );

  /*
  const handleChangeEvent = useCallback(
    (evt: React.ChangeEvent) => {
      if (isDisabled) {
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled],
  );
  */

  const handleClipboardEvent = useCallback(
    (evt: React.ClipboardEvent) => {
      if (isDisabled) {
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled],
  );

  const handleDragEvent = useCallback(
    (evt: React.DragEvent) => {
      if (isDisabled) {
        evt.preventDefault();
        evt.stopPropagation();
      }
    },
    [isDisabled],
  );

  if (!isDisabled) {
    return {};
  }

  return {
    'aria-disabled': true,

    // mouse and touch events
    onMouseDown: handleMouseEvent,
    onMouseUp: handleMouseEvent,
    onClick: handleMouseEvent,
    onTouchStart: handleTouchEvent,
    onTouchEnd: handleTouchEvent,

    // pointer events (capture so we run before e.g. Radix open handlers)
    onPointerDown: handlePointerEvent,
    onPointerDownCapture: handlePointerEvent,

    // keyboard events
    onKeyDown: handleKeyboardEvent,
    onKeyUp: handleKeyboardEvent,

    // form events
    onInput: handleFormEvent,
    onSubmit: handleFormEvent,
    onReset: handleFormEvent,
    // onChange: handleChangeEvent,

    // clipboard events
    ...(!isTextField && { onCopy: handleClipboardEvent }),
    onCut: handleClipboardEvent,
    onPaste: handleClipboardEvent,

    // drag events
    onDrag: handleDragEvent,
    onDragStart: handleDragEvent,
    onDragEnd: handleDragEvent,
    onDrop: handleDragEvent,
  };
}

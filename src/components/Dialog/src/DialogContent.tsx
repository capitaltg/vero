import { focusFirstInteractable } from '@/lib/focus';
import { styles } from '@/lib/styles';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { useComposedRefs } from '@radix-ui/react-compose-refs';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import * as React from 'react';
import { useCallback, useRef } from 'react';
import { DialogContentProps } from '../types';
import { DialogPortal } from './Dialog';
import { DialogOverlay } from './DialogOverlay';

const OPEN_LAYER_SELECTOR = [
  '[role="dialog"][data-state="open"]',
  '[role="alertdialog"][data-state="open"]',
  '[data-radix-popper-content-wrapper]',
].join(',');

/**
 * The dialog itself, rendered in a portal over a dimmed overlay, with a close (X) button in
 * its corner. Escape or a click outside closes it, though a click outside doesn't close an
 * alert dialog or one with `closeOnOutsideClick={false}`. When it opens, focus moves to the close
 * button, its first control, so screen readers start at the top. Give it a `DialogTitle` so
 * screen readers can name it.
 */
const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>((props, ref) => {
  const {
    className,
    children,
    zIndex,
    style,
    onOpenAutoFocus,
    onFocus,
    onPointerDownOutside,
    // An alert dialog needs an answer, so a stray click outside doesn't dismiss it.
    closeOnOutsideClick = props.role !== 'alertdialog',
    ...rest
  } = props;
  const resolvedZIndex = getZIndex('dialog', zIndex);

  const handlePointerDownOutside = useCallback(
    (event: CustomEvent<{ originalEvent: PointerEvent }>) => {
      onPointerDownOutside?.(event);
      if (!closeOnOutsideClick) event.preventDefault();
    },
    [onPointerDownOutside, closeOnOutsideClick],
  );

  // A modal Dialog sets `pointer-events: none` on body, and each layer nested in it (Popover,
  // Select, DropdownMenu) that does the same remembers the body's value when it opened, to restore
  // when it closes. Radix coordinates this when every layer shares one copy of
  // @radix-ui/react-dismissable-layer. With duplicate copies in a consumer's node_modules, one
  // Escape closes the nested layer and the dialog together, and the nested layer can restore the
  // `none` it saw last, freezing the page. Once the content unmounts and nothing is left open,
  // clear that stale value.
  const clearStalePointerEvents = useCallback((node: HTMLDivElement | null) => {
    if (node) return;
    setTimeout(() => {
      const { body } = document;
      if (body.style.pointerEvents === 'none' && !document.querySelector(OPEN_LAYER_SELECTOR)) {
        body.style.pointerEvents = '';
      }
    });
  }, []);
  const composedRef = useComposedRefs(ref, clearStalePointerEvents);

  // Opening focuses the first control, the close button, without scrolling, so a tall dialog
  // opens at its top.
  const isAutoFocusing = useRef(false);

  const handleOpenAutoFocus = useCallback(
    (event: Event) => {
      onOpenAutoFocus?.(event);
      if (event.defaultPrevented) return;

      event.preventDefault();
      isAutoFocusing.current = true;
      try {
        focusFirstInteractable(event.currentTarget as HTMLElement);
      } finally {
        isAutoFocusing.current = false;
      }
    },
    [onOpenAutoFocus],
  );

  // When Tab wraps from the last control to the first (or back), Radix's focus trap moves focus
  // with `preventScroll`, so in a dialog that scrolls, the focused control can be out of view.
  // Scroll it into view. Focus inside portaled layers (a Combobox list) bubbles here through
  // React but isn't in this element, so it's left alone.
  const handleFocus = useCallback(
    (event: React.FocusEvent<HTMLDivElement>) => {
      onFocus?.(event);
      const { target, currentTarget } = event;
      if (isAutoFocusing.current || target === currentTarget) return;
      if (!currentTarget.contains(target)) return;
      target.scrollIntoView?.({ block: 'nearest' });
    },
    [onFocus],
  );

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={composedRef}
        className={cn(
          'vero-dialog',
          // Capped at the viewport height and scrollable, so a dialog taller than a short or
          // zoomed screen can still be read and its buttons reached (WCAG 1.4.10 Reflow).
          `fixed left-[50%] top-[50%] grid max-h-[calc(100dvh-2rem)] w-full max-w-lg
          translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto border bg-background px-6 py-6
          shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out
          data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95
          data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2
          data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2
          data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg`,
          className,
        )}
        style={{ zIndex: resolvedZIndex, ...style }}
        onOpenAutoFocus={handleOpenAutoFocus}
        {...rest}
        onFocus={handleFocus}
        onPointerDownOutside={handlePointerDownOutside}
      >
        {/* First in the dialog, so opening focuses it: screen readers start at the top and read
            the title and content in order, and a dialog taller than the screen opens at its top. */}
        <DialogPrimitive.Close
          className={cn(
            styles.focusRing,
            styles.focusRingSm,
            `absolute right-4 top-4 shrink-0 rounded-full bg-transparent px-1.5 py-1.5 opacity-70
            transition hover:bg-black/10 hover:opacity-100 focus:bg-black/10 focus:opacity-100`,
          )}
        >
          <X className="h-5 w-5" strokeWidth={3} />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});
DialogContent.displayName = 'DialogContent';

export { DialogContent };

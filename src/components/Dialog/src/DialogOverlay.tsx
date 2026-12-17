import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as React from 'react';
import { DialogOverlayProps } from '../types';

/**
 * The dimmed layer behind the dialog. `DialogContent` already renders one, so you rarely need
 * it on its own.
 */
const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  DialogOverlayProps
>(({ className, zIndex, style, ...props }, ref) => {
  const resolvedZIndex = getZIndex('overlay', zIndex);

  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn(
        `fixed inset-0 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out
        data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`,
        className,
      )}
      style={{ zIndex: resolvedZIndex, ...style }}
      {...props}
    />
  );
});
DialogOverlay.displayName = 'DialogOverlay';

export { DialogOverlay };

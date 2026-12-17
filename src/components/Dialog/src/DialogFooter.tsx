import { cn } from '@/lib/utils';
import { DialogFooterProps } from '../types';

/**
 * Holds the dialog's action buttons, in a row at the bottom right. On small screens they stack,
 * with the last button on top, 0.5rem apart.
 */
const DialogFooter = ({ className, ...props }: DialogFooterProps) => (
  <div
    className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
    {...props}
  />
);
DialogFooter.displayName = 'DialogFooter';

export { DialogFooter };

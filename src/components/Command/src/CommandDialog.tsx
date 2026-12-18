import { Dialog, DialogContent } from '@/components/Dialog/src/Dialog';
import { CommandDialogProps } from '../types';
import { Command } from './Command';

// A command palette opens ready to type, so focus the search field rather than the close button
// a Dialog focuses by default.
const focusSearch = (event: Event) => {
  const search = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('[cmdk-input]');
  if (!search) return;
  event.preventDefault();
  search.focus();
};

const CommandDialog = ({ children, ...props }: CommandDialogProps) => {
  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden px-0 py-0 shadow-lg" onOpenAutoFocus={focusSearch}>
        <Command
          className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium
            [&_[cmdk-group-heading]]:text-muted-foreground
            [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2
            [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12
            [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5
            [&_[cmdk-item]_svg]:w-5"
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
};
CommandDialog.displayName = 'CommandDialog';

export { CommandDialog };

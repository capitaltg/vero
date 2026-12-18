import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useEffect } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../../Button';
import { Combobox } from '../../Combobox';
import { Dialog, DialogContent, DialogTrigger } from './Dialog';
import { DialogDescription } from './DialogDescription';
import { DialogFooter } from './DialogFooter';
import { DialogHeader } from './DialogHeader';
import { DialogOverlay } from './DialogOverlay';
import { DialogTitle } from './DialogTitle';
import type { DialogContentProps } from '../types';

describe('Dialog', () => {
  describe('Accessibility', () => {
    const FormDialog = ({ onOpenAutoFocus }: { onOpenAutoFocus?: (event: Event) => void }) => (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="primary">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent onOpenAutoFocus={onOpenAutoFocus}>
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>Make changes to your profile here.</DialogDescription>
          </DialogHeader>
          <label htmlFor="name">Name</label>
          <input id="name" />
          <DialogFooter>
            <Button type="submit" variant="primary">
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );

    it('moves focus to the close button when opened', async () => {
      const user = userEvent.setup();
      render(<FormDialog />);

      await user.click(screen.getByRole('button', { name: 'Open Dialog' }));

      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
      });
    });

    it('puts the close button before the title, so screen readers read from the top', () => {
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>Make changes to your profile here.</DialogDescription>
            <Button>Save changes</Button>
          </DialogContent>
        </Dialog>,
      );

      const close = screen.getByRole('button', { name: 'Close' });
      const title = screen.getByRole('heading', { name: 'Edit Profile' });
      expect(screen.getByRole('dialog').firstElementChild).toBe(close);
      expect(close.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it('moves on from the close button to the first field with Tab', async () => {
      const user = userEvent.setup();
      render(<FormDialog />);

      await user.click(screen.getByRole('button', { name: 'Open Dialog' }));
      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
      });
      await user.tab();

      expect(screen.getByLabelText('Name')).toHaveFocus();
    });

    it('reaches the safe choice before the destructive one in a confirmation', async () => {
      const user = userEvent.setup();

      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you sure?</DialogTitle>
              <DialogDescription>This action cannot be undone.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button>Cancel</Button>
              <Button variant="danger">Delete Account</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>,
      );

      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
      });
      await user.tab();

      expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    });

    it('lets onOpenAutoFocus start a form at its first field', async () => {
      const user = userEvent.setup();
      const focusName = (event: Event) => {
        event.preventDefault();
        document.getElementById('name')?.focus();
      };
      render(<FormDialog onOpenAutoFocus={focusName} />);

      await user.click(screen.getByRole('button', { name: 'Open Dialog' }));

      await waitFor(() => {
        expect(screen.getByLabelText('Name')).toHaveFocus();
      });
    });
  });

  describe('Closing', () => {
    const renderDialog = (contentProps: Partial<DialogContentProps> = {}) => {
      const onOpenChange = vi.fn();
      render(
        <Dialog defaultOpen onOpenChange={onOpenChange}>
          <DialogContent {...contentProps}>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>Make changes to your profile here.</DialogDescription>
            <Button>Save changes</Button>
          </DialogContent>
        </Dialog>,
      );
      return onOpenChange;
    };

    // Radix starts listening a tick after the dialog opens, and closes it on the click that
    // follows a pointerdown on the backdrop.
    const clickOutside = async () => {
      await act(() => new Promise(resolve => setTimeout(resolve, 0)));
      const backdrop = document.querySelector<HTMLElement>('.fixed.inset-0[data-state="open"]')!;
      fireEvent.pointerDown(backdrop, { button: 0 });
      fireEvent.pointerUp(backdrop, { button: 0 });
      fireEvent.click(backdrop, { button: 0 });
    };

    it('closes on a click outside by default', async () => {
      const onOpenChange = renderDialog();
      await clickOutside();
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('stays open on a click outside with closeOnOutsideClick={false}', async () => {
      const onOpenChange = renderDialog({ closeOnOutsideClick: false });
      await clickOutside();
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it("stays open on a click outside when it's an alert dialog", async () => {
      const onOpenChange = renderDialog({ role: 'alertdialog' });
      await clickOutside();
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });

    it('closes an alert dialog on a click outside when closeOnOutsideClick is true', async () => {
      const onOpenChange = renderDialog({ role: 'alertdialog', closeOnOutsideClick: true });
      await clickOutside();
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('still calls onPointerDownOutside when it stays open', async () => {
      const onPointerDownOutside = vi.fn();
      renderDialog({ closeOnOutsideClick: false, onPointerDownOutside });
      await clickOutside();
      expect(onPointerDownOutside).toHaveBeenCalledTimes(1);
    });

    it('still closes on Escape with closeOnOutsideClick={false}', async () => {
      const user = userEvent.setup();
      const onOpenChange = renderDialog({ closeOnOutsideClick: false });
      await user.keyboard('{Escape}');
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('still closes on the close button with closeOnOutsideClick={false}', async () => {
      const user = userEvent.setup();
      const onOpenChange = renderDialog({ closeOnOutsideClick: false });
      await user.click(screen.getByRole('button', { name: 'Close' }));
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });

  describe('Scrolling focus into view', () => {
    const renderLongDialog = () =>
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Privacy notice</DialogTitle>
            <DialogDescription>Read it before you continue.</DialogDescription>
            <DialogFooter>
              <Button>Cancel</Button>
              <Button variant="primary">I agree</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>,
      );

    it('scrolls the close button into view when Tab wraps to it from the last control', async () => {
      const user = userEvent.setup();
      const scrollIntoView = vi
        .spyOn(Element.prototype, 'scrollIntoView')
        .mockImplementation(() => {});
      renderLongDialog();
      const close = screen.getByRole('button', { name: 'Close' });

      screen.getByRole('button', { name: 'I agree' }).focus();
      scrollIntoView.mockClear();
      await user.tab();

      expect(close).toHaveFocus();
      expect(scrollIntoView).toHaveBeenCalledTimes(1);
      expect(scrollIntoView.mock.contexts[0]).toBe(close);
      expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
      scrollIntoView.mockRestore();
    });

    it('scrolls the last control into view when Shift+Tab wraps to it from the close button', async () => {
      const user = userEvent.setup();
      const scrollIntoView = vi
        .spyOn(Element.prototype, 'scrollIntoView')
        .mockImplementation(() => {});
      renderLongDialog();
      const agree = screen.getByRole('button', { name: 'I agree' });

      screen.getByRole('button', { name: 'Close' }).focus();
      scrollIntoView.mockClear();
      await user.tab({ shift: true });

      expect(agree).toHaveFocus();
      expect(scrollIntoView.mock.contexts.at(-1)).toBe(agree);
      scrollIntoView.mockRestore();
    });

    it("doesn't scroll when the dialog opens, so a tall dialog opens at its top", async () => {
      const scrollIntoView = vi
        .spyOn(Element.prototype, 'scrollIntoView')
        .mockImplementation(() => {});
      renderLongDialog();

      await waitFor(() => expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus());
      expect(scrollIntoView).not.toHaveBeenCalled();
      scrollIntoView.mockRestore();
    });

    it('still calls an onFocus passed to DialogContent', async () => {
      const onFocus = vi.fn();
      render(
        <Dialog defaultOpen>
          <DialogContent onFocus={onFocus}>
            <DialogTitle>Title</DialogTitle>
            <DialogDescription>Description</DialogDescription>
          </DialogContent>
        </Dialog>,
      );

      await waitFor(() => expect(onFocus).toHaveBeenCalled());
    });
  });

  describe('Layout', () => {
    it('caps its height at the viewport and scrolls, so tall content stays reachable', () => {
      render(
        <Dialog open>
          <DialogContent>
            <DialogTitle>Title</DialogTitle>
            <DialogDescription>Description</DialogDescription>
          </DialogContent>
        </Dialog>,
      );
      // Layout isn't computed in tests; the browser check is in the PR. This guards the classes.
      expect(screen.getByRole('dialog')).toHaveClass(
        'max-h-[calc(100dvh-2rem)]',
        'overflow-y-auto',
      );
    });
  });

  describe('Stacking', () => {
    it('keeps the content z-index when style is passed', () => {
      render(
        <Dialog open>
          <DialogContent style={{ maxWidth: 300 }} zIndex={77}>
            <DialogTitle>Title</DialogTitle>
            <DialogDescription>Description</DialogDescription>
          </DialogContent>
        </Dialog>,
      );
      expect(screen.getByRole('dialog')).toHaveStyle({ zIndex: '77', maxWidth: '300px' });
    });

    it('keeps the overlay z-index when style is passed', () => {
      render(
        <Dialog open>
          <DialogOverlay data-testid="overlay" style={{ opacity: 0.5 }} zIndex={66} />
        </Dialog>,
      );
      expect(screen.getByTestId('overlay')).toHaveStyle({ zIndex: '66', opacity: '0.5' });
    });
  });

  describe('Nested popovers', () => {
    it('lets a Combobox option be selected inside a modal Dialog', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      render(
        <Dialog modal open>
          <DialogContent>
            <DialogTitle>Pick one</DialogTitle>
            <DialogDescription>Choose an option.</DialogDescription>
            <Combobox
              options={[
                { label: 'Alpha', value: 'a' },
                { label: 'Beta', value: 'b' },
              ]}
              placeholder="Select"
              value=""
              onChange={onChange}
            />
          </DialogContent>
        </Dialog>,
      );

      await user.click(screen.getByRole('button', { name: 'Select' }));
      await user.click(await screen.findByText('Beta'));

      expect(onChange).toHaveBeenCalledWith('b');
    });

    it('clears a stale body pointer-events: none left behind by a nested layer on close', async () => {
      const user = userEvent.setup();
      // Mimics a nested layer from a duplicate copy of @radix-ui/react-dismissable-layer, which
      // restores the `none` it saw when it opened after the dialog has already restored body.
      const StaleNestedLayer = () => {
        useEffect(() => {
          return () => {
            document.body.style.pointerEvents = 'none';
          };
        }, []);
        return null;
      };

      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Pick one</DialogTitle>
            <DialogDescription>Choose an option.</DialogDescription>
            <StaleNestedLayer />
          </DialogContent>
        </Dialog>,
      );

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(document.body.style.pointerEvents).toBe('');
      });
    });
  });

  describe('Layout', () => {
    it('spaces the footer buttons both when stacked and in a row', () => {
      render(<DialogFooter data-testid="footer" />);
      // Layout isn't computed in tests; gap applies to the stacked column and the row alike.
      const footer = screen.getByTestId('footer');
      expect(footer).toHaveClass('flex-col-reverse', 'gap-2', 'sm:flex-row');
      expect(footer).not.toHaveClass('sm:space-x-2');
    });
  });
});

import { render, screen, waitFor } from '@testing-library/react';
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

describe('Dialog', () => {
  describe('Accessibility', () => {
    it('moves focus to the first interactable element when opened', async () => {
      const user = userEvent.setup();

      render(
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="primary">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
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
        </Dialog>,
      );

      await user.click(screen.getByRole('button', { name: 'Open Dialog' }));

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      const nameInput = screen.getByLabelText('Name');
      expect(nameInput).toHaveFocus();
    });

    it('moves focus to the first footer button when there are no earlier inputs', async () => {
      const user = userEvent.setup();

      render(
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="danger">Delete Account</Button>
          </DialogTrigger>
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

      await user.click(screen.getByRole('button', { name: 'Delete Account' }));

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    });

    it('moves focus to the first link when navigation is link-only', async () => {
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Menu</DialogTitle>
            <DialogDescription>Choose a destination.</DialogDescription>
            <nav>
              <a href="#home">Home</a>
              <a href="#about">About</a>
            </nav>
          </DialogContent>
        </Dialog>,
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
      expect(screen.getByRole('button', { name: 'Close' })).not.toHaveFocus();
    });

    it('skips aria-disabled controls when finding the first interactable element', async () => {
      render(
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Confirm</DialogTitle>
            <DialogDescription>Choose an action.</DialogDescription>
            <Button isDisabled>Disabled action</Button>
            <Button>Enabled action</Button>
          </DialogContent>
        </Dialog>,
      );

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      expect(screen.getByRole('button', { name: 'Enabled action' })).toHaveFocus();
    });

    it('does not move focus to the close button when other interactables exist', async () => {
      const user = userEvent.setup();

      render(
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="primary">Open</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Actions</DialogTitle>
            <DialogDescription>Select a primary action.</DialogDescription>
            <Button>Primary action</Button>
          </DialogContent>
        </Dialog>,
      );

      await user.click(screen.getByRole('button', { name: 'Open' }));

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });

      expect(screen.getByRole('button', { name: 'Primary action' })).toHaveFocus();
      expect(screen.getByRole('button', { name: 'Close' })).not.toHaveFocus();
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

    it('scrolls the first control into view when Tab wraps to it from the close button', async () => {
      const user = userEvent.setup();
      const scrollIntoView = vi
        .spyOn(Element.prototype, 'scrollIntoView')
        .mockImplementation(() => {});
      renderLongDialog();
      const close = screen.getByRole('button', { name: 'Close' });
      const cancel = screen.getByRole('button', { name: 'Cancel' });

      close.focus();
      scrollIntoView.mockClear();
      await user.tab();

      expect(cancel).toHaveFocus();
      expect(scrollIntoView).toHaveBeenCalledTimes(1);
      expect(scrollIntoView.mock.contexts[0]).toBe(cancel);
      expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
      scrollIntoView.mockRestore();
    });

    it('scrolls the close button into view when Shift+Tab wraps to it', async () => {
      const user = userEvent.setup();
      const scrollIntoView = vi
        .spyOn(Element.prototype, 'scrollIntoView')
        .mockImplementation(() => {});
      renderLongDialog();
      const close = screen.getByRole('button', { name: 'Close' });

      screen.getByRole('button', { name: 'Cancel' }).focus();
      scrollIntoView.mockClear();
      await user.tab({ shift: true });

      expect(close).toHaveFocus();
      expect(scrollIntoView.mock.contexts.at(-1)).toBe(close);
      scrollIntoView.mockRestore();
    });

    it("doesn't scroll when the dialog opens, so a tall dialog opens at its top", async () => {
      const scrollIntoView = vi
        .spyOn(Element.prototype, 'scrollIntoView')
        .mockImplementation(() => {});
      renderLongDialog();

      await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus());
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

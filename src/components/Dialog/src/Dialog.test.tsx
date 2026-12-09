import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useEffect } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from '../../Button';
import { Combobox } from '../../Combobox';
import { Dialog, DialogContent, DialogPortal, DialogTrigger } from './Dialog';
import { DialogOverlay } from './DialogOverlay';
import { DialogDescription } from './DialogDescription';
import { DialogFooter } from './DialogFooter';
import { DialogHeader } from './DialogHeader';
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

  describe('Layering', () => {
    it('keeps the dialog z-index when a style prop is passed', () => {
      render(
        <Dialog open>
          <DialogContent style={{ width: 100 }} zIndex={77}>
            <DialogTitle>Title</DialogTitle>
            <DialogDescription>Details</DialogDescription>
          </DialogContent>
        </Dialog>,
      );

      const dialog = screen.getByRole('dialog');
      expect(dialog.style.zIndex).toBe('77');
      expect(dialog.style.width).toBe('100px');
    });

    it('keeps the overlay z-index when a style prop is passed', () => {
      render(
        <Dialog open>
          <DialogPortal>
            <DialogOverlay data-testid="overlay" style={{ width: 100 }} zIndex={77} />
          </DialogPortal>
        </Dialog>,
      );

      const overlay = screen.getByTestId('overlay');
      expect(overlay.style.zIndex).toBe('77');
      expect(overlay.style.width).toBe('100px');
    });
  });
});

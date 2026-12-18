import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { UseAriaDisabledOptions } from './types';
import { useAriaDisabled } from './useAriaDisabled';

// The parent's handlers show whether an event got past the hook.
const renderControl = (options: UseAriaDisabledOptions) => {
  const onParentKeyDown = vi.fn();
  const onParentClick = vi.fn();
  const Control = () => <button {...useAriaDisabled(options)}>Option</button>;
  render(
    <div onClick={onParentClick} onKeyDown={onParentKeyDown}>
      <Control />
    </div>,
  );
  return { control: screen.getByRole('button'), onParentKeyDown, onParentClick };
};

// fireEvent returns false when the event's default was prevented.
const expectBlocked = (control: HTMLElement, key: string, onParentKeyDown: () => void) => {
  expect(fireEvent.keyDown(control, { key })).toBe(false);
  expect(onParentKeyDown).not.toHaveBeenCalled();
};

const expectAllowed = (control: HTMLElement, key: string, onParentKeyDown: () => void) => {
  expect(fireEvent.keyDown(control, { key })).toBe(true);
  expect(onParentKeyDown).toHaveBeenCalledTimes(1);
};

const NAVIGATION_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
const ACTIVATION_AND_TYPING_KEYS = ['Enter', ' ', 'a', 'PageDown', 'Delete'];

describe('useAriaDisabled', () => {
  describe('when not disabled', () => {
    it('adds nothing, so every key and click gets through', () => {
      const { control, onParentKeyDown, onParentClick } = renderControl({ isDisabled: false });

      expect(control).not.toHaveAttribute('aria-disabled');
      expectAllowed(control, 'Enter', onParentKeyDown);
      fireEvent.click(control);
      expect(onParentClick).toHaveBeenCalledTimes(1);
    });

    it('ignores allowNavigationKeys', () => {
      const { control } = renderControl({ isDisabled: false, allowNavigationKeys: true });
      expect(control).not.toHaveAttribute('aria-disabled');
    });
  });

  describe('when disabled', () => {
    it('sets aria-disabled and stays focusable', () => {
      const { control } = renderControl({ isDisabled: true });

      expect(control).toHaveAttribute('aria-disabled', 'true');
      expect(control).not.toBeDisabled();
      control.focus();
      expect(control).toHaveFocus();
    });

    it('blocks clicks', () => {
      const { control, onParentClick } = renderControl({ isDisabled: true });

      expect(fireEvent.click(control)).toBe(false);
      expect(onParentClick).not.toHaveBeenCalled();
    });

    it.each(['Tab', 'Escape'])('lets %s through', key => {
      const { control, onParentKeyDown } = renderControl({ isDisabled: true });
      expectAllowed(control, key, onParentKeyDown);
    });

    it.each(NAVIGATION_KEYS)('blocks %s by default', key => {
      const { control, onParentKeyDown } = renderControl({ isDisabled: true });
      expectBlocked(control, key, onParentKeyDown);
    });

    it.each(ACTIVATION_AND_TYPING_KEYS)('blocks %j', key => {
      const { control, onParentKeyDown } = renderControl({ isDisabled: true });
      expectBlocked(control, key, onParentKeyDown);
    });
  });

  describe('when disabled with allowNavigationKeys', () => {
    it.each(NAVIGATION_KEYS)('lets %s through', key => {
      const { control, onParentKeyDown } = renderControl({
        isDisabled: true,
        allowNavigationKeys: true,
      });
      expectAllowed(control, key, onParentKeyDown);
    });

    it.each(['Tab', 'Escape'])('still lets %s through', key => {
      const { control, onParentKeyDown } = renderControl({
        isDisabled: true,
        allowNavigationKeys: true,
      });
      expectAllowed(control, key, onParentKeyDown);
    });

    it.each(ACTIVATION_AND_TYPING_KEYS)('still blocks %j', key => {
      const { control, onParentKeyDown } = renderControl({
        isDisabled: true,
        allowNavigationKeys: true,
      });
      expectBlocked(control, key, onParentKeyDown);
    });

    it('still blocks clicks', () => {
      const { control, onParentClick } = renderControl({
        isDisabled: true,
        allowNavigationKeys: true,
      });

      expect(fireEvent.click(control)).toBe(false);
      expect(onParentClick).not.toHaveBeenCalled();
    });

    it('still sets aria-disabled', () => {
      const { control } = renderControl({ isDisabled: true, allowNavigationKeys: true });
      expect(control).toHaveAttribute('aria-disabled', 'true');
    });
  });
});

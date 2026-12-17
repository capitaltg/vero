import React, { useContext } from 'react';
import { NavbarProps } from '../types';

export interface NavbarContextValue {
  /** Below this breakpoint the nav folds into the menu panel. */
  collapseBelow: NonNullable<NavbarProps['collapseBelow']>;
  /** Whether the viewport is at or above `collapseBelow`, so the nav is laid out in the bar. */
  isExpanded: boolean;
  /** Whether the small-screen nav panel is open. */
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  /** The id of the open `NavbarDropdown`, so only one is open at a time. */
  openDropdown: string | null;
  setOpenDropdown: (id: string | null) => void;
  /**
   * Close every dropdown and the small-screen panel, e.g. after a link is followed. Pass
   * the item that was chosen as `returnFocusFrom`: if it still has focus, focus moves to
   * the button that opened what closed, so it isn't lost when the item is hidden.
   */
  closeAll: (options?: { returnFocusFrom?: Element }) => void;
  /**
   * The element at the bottom of the small-screen nav panel that `NavbarProfile` portals
   * its account section into. `null` when there is no `NavbarNav`.
   */
  profileSlot: HTMLElement | null;
  setProfileSlot: (element: HTMLElement | null) => void;
  /**
   * The element after the navbar's children that `NavbarNav` portals its menu button into,
   * so the button follows the actions in the tab order as it does on screen.
   */
  toggleSlot: HTMLElement | null;
  setToggleSlot: (element: HTMLElement | null) => void;
}

export const NavbarContext = React.createContext<NavbarContextValue | null>(null);

/**
 * `true` inside the "More" dropdown that holds the nav items that don't fit on one line.
 * There, `NavbarItem`s render as dropdown links and `NavbarDropdown`s as labelled groups.
 */
export const NavbarOverflowContext = React.createContext(false);

export function useNavbar(component: string): NavbarContextValue {
  const context = useContext(NavbarContext);
  if (!context) {
    throw new Error(`${component} must be used within a Navbar.`);
  }
  return context;
}

import { warnExperimental } from '@/lib/experimental';
import { cn } from '@/lib/utils';
import { getZIndex } from '@/lib/z-index';
import { Slot } from '@radix-ui/react-slot';
import React, {
  useCallback,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import {
  navbarActionsClasses,
  navbarActionClasses,
  navbarBadgeClasses,
  navbarBrandClasses,
  navbarContainerClasses,
  navbarLinkClasses,
  navbarNavListVariants,
  navbarMenuIconLineClasses,
  navbarMenuIconOpenClasses,
  navbarNavVariants,
  navbarToggleVariants,
  navbarTopLinkVariants,
  navbarVariants,
} from '../constants';
import {
  NavbarActionProps,
  NavbarActionsProps,
  NavbarBrandProps,
  NavbarItemProps,
  NavbarNavProps,
  NavbarProps,
} from '../types';
import { NavbarContext, NavbarContextValue, NavbarOverflowContext, useNavbar } from './context';
import { NavbarDisclosure, NavbarDropdownItem } from './NavbarDropdown';
import { useModalPanel } from './useModalPanel';

/* Tailwind's default `sm`, `md` and `lg` widths, which Vero's theme keeps. They must match
   the `sm:`, `md:` and `lg:` classes in `constants.ts`. */
const BREAKPOINT_WIDTHS = { sm: 640, md: 768, lg: 1024 } as const;

/** Whether the viewport is at least `width` pixels wide, kept up to date as it resizes. */
function useMinWidth(width: number): boolean {
  const query = `(min-width: ${width}px)`;
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {};
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches,
    () => false,
  );
}

/**
 * The button that opened what holds `item`: the menu button when the small-screen panel
 * is open, as closing it hides everything inside; otherwise the button of the dropdown
 * the item is in. `null` for an item that stays in view, such as a top-level link in the
 * bar. Each button names what it opens with `aria-controls`.
 */
function findReturnFocus(item: Element, panelOpen: boolean): HTMLElement | null {
  const container = panelOpen
    ? item.closest('.vero-navbar-nav')
    : item.closest('.vero-navbar-dropdown-panel');
  if (!container?.id) return null;
  return document.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(container.id)}"]`);
}

/**
 * A site header with a brand, primary navigation and a right-aligned area for actions and
 * the user's profile menu. Compose it from `NavbarBrand`, `NavbarNav` (holding
 * `NavbarItem`s and `NavbarDropdown`s) and `NavbarActions` (holding `NavbarAction`s and a
 * `NavbarProfile`), in that order.
 *
 * @experimental
 */
const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  (
    {
      className,
      containerClassName,
      collapseBelow = 'md',
      sticky = false,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [profileSlot, setProfileSlot] = useState<HTMLElement | null>(null);
    const [toggleSlot, setToggleSlot] = useState<HTMLElement | null>(null);
    const isExpanded = useMinWidth(BREAKPOINT_WIDTHS[collapseBelow]);

    useEffect(() => {
      warnExperimental('Navbar', '`Navbar` and the other navbar components are');
    }, []);

    const context = useMemo<NavbarContextValue>(
      () => ({
        collapseBelow,
        isExpanded,
        mobileOpen,
        setMobileOpen,
        openDropdown,
        setOpenDropdown,
        closeAll: ({ returnFocusFrom } = {}) => {
          const returnTo =
            returnFocusFrom && document.activeElement === returnFocusFrom
              ? findReturnFocus(returnFocusFrom, mobileOpen && !isExpanded)
              : null;
          setOpenDropdown(null);
          setMobileOpen(false);
          returnTo?.focus();
        },
        profileSlot,
        setProfileSlot,
        toggleSlot,
        setToggleSlot,
      }),
      [collapseBelow, isExpanded, mobileOpen, openDropdown, profileSlot, toggleSlot],
    );

    return (
      <NavbarContext.Provider value={context}>
        <header
          ref={ref}
          className={cn(navbarVariants({ sticky }), className)}
          style={sticky ? { zIndex: getZIndex('dropdown'), ...style } : style}
          {...props}
        >
          <div className={cn('vero-navbar-container', navbarContainerClasses, containerClassName)}>
            {children}
            {/* NavbarNav renders its menu button here, after the actions. */}
            <div ref={setToggleSlot} className="vero-navbar-toggle-slot contents" />
          </div>
        </header>
      </NavbarContext.Provider>
    );
  },
);
Navbar.displayName = 'Navbar';

/**
 * The logo and product name, usually linking home.
 * @experimental
 */
const NavbarBrand = React.forwardRef<HTMLAnchorElement, NavbarBrandProps>(
  ({ className, asChild = false, ...props }, ref) => {
    useNavbar('NavbarBrand');
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp
        ref={ref}
        className={cn('vero-navbar-brand', navbarBrandClasses, className)}
        {...props}
      />
    );
  },
);
NavbarBrand.displayName = 'NavbarBrand';

/** Three bars that morph into an X while the small-screen panel is open. */
const MenuIcon = ({ open }: { open: boolean }) => (
  <svg
    aria-hidden="true"
    className="size-6"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <line
      className={cn(navbarMenuIconLineClasses, open && navbarMenuIconOpenClasses.top)}
      x1="4"
      x2="20"
      y1="6"
      y2="6"
    />
    <line
      className={cn(navbarMenuIconLineClasses, open && navbarMenuIconOpenClasses.middle)}
      x1="4"
      x2="20"
      y1="12"
      y2="12"
    />
    <line
      className={cn(navbarMenuIconLineClasses, open && navbarMenuIconOpenClasses.bottom)}
      x1="4"
      x2="20"
      y1="18"
      y2="18"
    />
  </svg>
);

/* Used for the "More" button until it has rendered once and can be measured. */
const ESTIMATED_MORE_WIDTH = 96;

/**
 * How many of the nav's items fit on one line. Above the `collapseBelow` breakpoint the
 * nav fills the space between the brand and the actions; items that don't fit move, in
 * order from the end, into a "More" dropdown. Below the breakpoint (the menu button is
 * showing) every item shows in the panel.
 *
 * Each item's width is measured while it is in the bar and remembered, so items in the
 * "More" dropdown can be brought back when the bar widens. A change in the number of
 * items starts again with every item in the bar.
 */
function useVisibleItemCount(
  count: number,
  refs: {
    navRef: React.RefObject<HTMLElement | null>;
    listRef: React.RefObject<HTMLUListElement | null>;
    /* An element, not a ref: the button mounts a render after the nav, once its slot
       exists, and the fit has to be measured again when it does. */
    toggle: HTMLButtonElement | null;
  },
): number {
  const { navRef, listRef, toggle } = refs;
  // The fit is stored with the item count it was measured for. When the count changes, the
  // stored fit no longer applies and every item shows until the next measurement. Deriving
  // this, rather than resetting state during render, means rendering never sets state, so
  // it can't loop ("Too many re-renders").
  const [fit, setFit] = useState({ count, visible: count });
  const visibleCount = fit.count === count ? fit.visible : count;
  const widths = useRef<number[]>([]);
  const moreWidth = useRef<number | null>(null);
  const measuredCount = useRef(count);

  const update = useCallback(() => {
    const nav = navRef.current;
    const list = listRef.current;
    if (!nav || !list || !toggle) return;
    // Setting the same fit again returns the same object, so React skips the re-render.
    const setVisibleCount = (visible: number) =>
      setFit(prev =>
        prev.count === count && prev.visible === visible ? prev : { count, visible },
      );
    if (measuredCount.current !== count) {
      measuredCount.current = count;
      widths.current = [];
    }
    if (window.getComputedStyle(toggle).display !== 'none') {
      setVisibleCount(count);
      return;
    }
    // Remember the widths of the items now in the bar. The "More" item comes last.
    Array.from(list.children).forEach((child, index) => {
      const { width } = child.getBoundingClientRect();
      if (child.classList.contains('vero-navbar-more')) moreWidth.current = width;
      else widths.current[index] = width;
    });
    const measured = widths.current.slice(0, count);
    if (measured.length < count) {
      setVisibleCount(count);
      return;
    }
    const available = nav.clientWidth;
    const total = measured.reduce((sum, width) => sum + width, 0);
    let next = count;
    if (total > available) {
      let used = moreWidth.current ?? ESTIMATED_MORE_WIDTH;
      next = 0;
      while (next < count && used + measured[next] <= available) {
        used += measured[next];
        next += 1;
      }
    }
    setVisibleCount(next);
  }, [count, navRef, listRef, toggle]);

  // Fit before paint, so items never flash in the wrong place: on mount, when the number of
  // items changes (`update` changes with it), and when items move into or out of "More", so
  // the "More" item's real width replaces the estimate. Other width changes come from the
  // ResizeObserver below. The dependency list matters: with none, this would run after every
  // render, and test setups that run effects during render, such as jest-react-hooks-shallow,
  // would set state on every render and loop ("Too many re-renders").
  useLayoutEffect(() => update(), [update, visibleCount]);

  // Re-fit when the bar resizes, and when the items change width without changing in number,
  // such as a label changing or a font loading. The list is as wide as its items (their text
  // doesn't wrap), so watching it covers them.
  useEffect(() => {
    const nav = navRef.current;
    const list = listRef.current;
    if (!nav || !list || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => update());
    observer.observe(nav);
    observer.observe(list);
    return () => observer.disconnect();
  }, [navRef, listRef, update]);

  return visibleCount;
}

/**
 * The primary navigation: a `<nav>` landmark holding a list of `NavbarItem`s and
 * `NavbarDropdown`s. Below the navbar's `collapseBelow` breakpoint it shows a menu button
 * at the far right that opens the list in a panel under the bar, followed by the
 * `NavbarProfile`'s account section.
 *
 * @experimental
 */
const NavbarNav = React.forwardRef<HTMLElement, NavbarNavProps>(
  (
    {
      className,
      children,
      'aria-label': ariaLabel = 'Main',
      toggleLabel = 'Menu',
      moreLabel = 'More',
      renderMoreTrigger,
      moreTriggerClassName,
      morePanelClassName,
      style,
      ...props
    },
    ref,
  ) => {
    const { collapseBelow, isExpanded, mobileOpen, setMobileOpen, setProfileSlot, toggleSlot } =
      useNavbar('NavbarNav');
    const navId = useId();
    const [toggle, setToggle] = useState<HTMLButtonElement | null>(null);
    const [nav, setNav] = useState<HTMLElement | null>(null);
    const navRef = useRef<HTMLElement | null>(null);
    const listRef = useRef<HTMLUListElement>(null);

    useImperativeHandle(ref, () => navRef.current as HTMLElement);

    const setNavElement = useCallback((element: HTMLElement | null) => {
      navRef.current = element;
      setNav(element);
    }, []);
    const closePanel = useCallback(() => setMobileOpen(false), [setMobileOpen]);
    const modal = mobileOpen && !isExpanded;
    const panelTop = useModalPanel({ active: modal, panel: nav, toggle, onClose: closePanel });

    const items = React.Children.toArray(children).filter(React.isValidElement);
    const visibleCount = useVisibleItemCount(items.length, { navRef, listRef, toggle });
    const visible = items.slice(0, visibleCount);
    const overflow = items.slice(visibleCount);
    const overflowActive = overflow.some(
      item => (item.props as { active?: boolean }).active === true,
    );

    // In the bar, Left and Right move between the top-level links and buttons, and Home
    // and End jump to the first and last, as in the ARIA disclosure navigation example.
    // Keys from an open dropdown's links reach here through React's tree, but only keys
    // on a top-level control are handled.
    const handleListKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
      const list = listRef.current;
      if (event.defaultPrevented || !isExpanded || !list) return;
      const controls = Array.from(list.children)
        .map(item => item.firstElementChild)
        .filter((control): control is HTMLElement => control instanceof HTMLElement);
      const index = controls.indexOf(event.target as HTMLElement);
      if (index === -1) return;
      const next = {
        ArrowLeft: controls[index - 1],
        ArrowRight: controls[index + 1],
        Home: controls[0],
        End: controls[controls.length - 1],
      }[event.key];
      if (!next) return;
      event.preventDefault();
      next.focus();
    };

    const toggleButton = (
      <button
        ref={setToggle}
        aria-controls={navId}
        aria-expanded={mobileOpen}
        className={cn('vero-navbar-toggle', navbarToggleVariants({ collapseBelow }))}
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <MenuIcon open={mobileOpen} />
        <span className="sr-only">{toggleLabel}</span>
      </button>
    );

    return (
      <>
        {/* Rendered after the actions, so Tab reaches it after them, as it appears. */}
        {toggleSlot ? createPortal(toggleButton, toggleSlot) : null}
        <nav
          ref={setNavElement}
          aria-label={ariaLabel}
          className={cn('vero-navbar-nav', navbarNavVariants({ collapseBelow }), className)}
          data-open={mobileOpen}
          id={navId}
          {...props}
          // Open on a small screen, the panel fills the screen below the bar.
          style={modal ? { ...style, top: panelTop, zIndex: getZIndex('dropdown') } : style}
        >
          <ul
            ref={listRef}
            className={cn('vero-navbar-list', navbarNavListVariants({ collapseBelow }))}
            onKeyDown={handleListKeyDown}
          >
            {visible}
            {overflow.length > 0 ? (
              <NavbarDisclosure
                active={overflowActive}
                className="vero-navbar-more"
                label={moreLabel}
                panelAlign="end"
                panelClassName={cn('vero-navbar-more-panel', morePanelClassName)}
                renderTrigger={
                  renderMoreTrigger
                    ? ({ isOpen, active }) =>
                        renderMoreTrigger({ label: moreLabel, isOpen, active })
                    : undefined
                }
                triggerClassName={moreTriggerClassName}
              >
                <NavbarOverflowContext.Provider value={true}>
                  {overflow}
                </NavbarOverflowContext.Provider>
              </NavbarDisclosure>
            ) : null}
          </ul>
          {/* NavbarProfile renders its small-screen account section here. */}
          <div ref={setProfileSlot} className="vero-navbar-profile-slot" />
        </nav>
      </>
    );
  },
);
NavbarNav.displayName = 'NavbarNav';

/**
 * A top-level navigation link. In the "More" dropdown it shows as a dropdown link.
 * @experimental
 */
const NavbarItem = React.forwardRef<HTMLAnchorElement, NavbarItemProps>(
  ({ className, active = false, asChild = false, onClick, ...props }, ref) => {
    const { collapseBelow, closeAll } = useNavbar('NavbarItem');
    const inOverflow = useContext(NavbarOverflowContext);
    if (inOverflow) {
      return (
        <NavbarDropdownItem
          ref={ref}
          active={active}
          asChild={asChild}
          className={className}
          onClick={onClick}
          {...props}
        />
      );
    }
    const Comp = asChild ? Slot : 'a';
    return (
      <li className="vero-navbar-item">
        <Comp
          ref={ref}
          aria-current={active ? 'page' : undefined}
          className={cn(
            'vero-navbar-link',
            navbarLinkClasses,
            navbarTopLinkVariants({ collapseBelow }),
            className,
          )}
          data-active={active}
          onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
            onClick?.(event);
            closeAll({ returnFocusFrom: event.currentTarget });
          }}
          {...props}
        />
      </li>
    );
  },
);
NavbarItem.displayName = 'NavbarItem';

/**
 * The right-aligned area for `NavbarAction`s, a `NavbarProfile` or other controls.
 * @experimental
 */
const NavbarActions = React.forwardRef<HTMLDivElement, NavbarActionsProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('vero-navbar-actions', navbarActionsClasses, className)}
      {...props}
    />
  ),
);
NavbarActions.displayName = 'NavbarActions';

function formatBadge(badge: number | string | null | undefined): string | null {
  if (badge === null || badge === undefined || badge === 0 || badge === '') return null;
  if (typeof badge === 'number' && badge > 99) return '99+';
  return String(badge);
}

/**
 * An icon button for the actions area, such as notifications or help, with an optional
 * count badge. Pass `href` to render a link instead of a button.
 *
 * @experimental
 */
const NavbarAction = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, NavbarActionProps>(
  ({ className, label, icon, badge, badgeLabel, ...props }, ref) => {
    useNavbar('NavbarAction');
    const badgeText = formatBadge(badge);
    const classes = cn('vero-navbar-action', navbarActionClasses, className);

    const content = (
      <>
        <span aria-hidden="true" className="contents">
          {icon}
        </span>
        <span className="sr-only">
          {label}
          {badgeText ? ` (${badgeLabel ?? badgeText})` : null}
        </span>
        {badgeText ? (
          <span aria-hidden="true" className={navbarBadgeClasses}>
            {badgeText}
          </span>
        ) : null}
      </>
    );

    if (props.href !== undefined) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        type="button"
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  },
);
NavbarAction.displayName = 'NavbarAction';

export { Navbar, NavbarAction, NavbarActions, NavbarBrand, NavbarItem, NavbarNav };

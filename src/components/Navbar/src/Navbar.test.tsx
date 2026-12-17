import { expectNoViolations } from '@/test/utils';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Bell } from 'lucide-react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { NavbarCustomMore } from '../demos/NavbarCustomMore';
import { NavbarCustomStyles } from '../demos/NavbarCustomStyles';
import { NavbarDefault } from '../demos/NavbarDefault';
import { NavbarManyItems } from '../demos/NavbarManyItems';
import { NavbarMinimal } from '../demos/NavbarMinimal';
import { NavbarProfileControls } from '../demos/NavbarProfileControls';
import { NavbarProfileTriggerBadge } from '../demos/NavbarProfileTriggerBadge';
import { NavbarProfileTriggerCustom } from '../demos/NavbarProfileTriggerCustom';
import { NavbarRouterLinks } from '../demos/NavbarRouterLinks';
import { NavbarWithActions } from '../demos/NavbarWithActions';
import { Navbar, NavbarAction, NavbarActions, NavbarBrand, NavbarItem, NavbarNav } from './Navbar';
import { NavbarDropdown, NavbarDropdownItem } from './NavbarDropdown';
import { NavbarProfile, NavbarProfileItem, NavbarProfileSeparator } from './NavbarProfile';
import { NavbarNavProps } from '../types';
import { getInitials } from './utils';
import { configureZIndex, resetZIndexConfig } from '@/lib/z-index';

const getMain = () => screen.getByRole('navigation', { name: 'Main' });

describe('Navbar', () => {
  describe('Accessibility', () => {
    it('has no violations for the default navbar', async () => {
      const { container } = render(<NavbarDefault />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with router links', async () => {
      const { container } = render(<NavbarRouterLinks />);
      expectNoViolations(await axe(container));
    });

    it.each([
      ['a badge', NavbarProfileTriggerBadge],
      ['a fully custom trigger', NavbarProfileTriggerCustom],
    ])('has no violations with %s on the profile trigger', async (_, Demo) => {
      const { container } = render(<Demo />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with a custom More dropdown', async () => {
      const { container } = render(<NavbarCustomMore />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with custom styles', async () => {
      const { container } = render(<NavbarCustomStyles />);
      expectNoViolations(await axe(container));
    });

    it('has no violations for the minimal navbar', async () => {
      const { container } = render(<NavbarMinimal />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with switch and checkbox items in the open profile menu', async () => {
      const user = userEvent.setup();
      const { container } = render(<NavbarProfileControls />);
      await user.click(screen.getByRole('button', { name: 'Jane Doe' }));
      await screen.findByRole('menu');
      expectNoViolations(await axe(container));
    });

    it('has no violations for a navbar with many items', async () => {
      const { container } = render(<NavbarManyItems />);
      expectNoViolations(await axe(container));
    });

    it('has no violations with a dropdown and the mobile panel open', async () => {
      const user = userEvent.setup();
      const { container } = render(<NavbarDefault />);
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      await user.click(screen.getByRole('button', { name: 'Projects' }));
      expectNoViolations(await axe(container));
    });
  });

  describe('Structure', () => {
    it('renders a banner with a named nav landmark and a list of links', () => {
      render(<NavbarDefault />);
      expect(screen.getByRole('banner')).toHaveClass('vero-navbar');
      const list = within(getMain()).getAllByRole('list')[0];
      expect(within(list).getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    });

    it('expands from the collapseBelow breakpoint', () => {
      render(
        <Navbar collapseBelow="lg">
          <NavbarBrand href="/">Acme</NavbarBrand>
          <NavbarNav>
            <NavbarItem href="/a">Alpha</NavbarItem>
          </NavbarNav>
        </Navbar>,
      );
      expect(screen.getByRole('button', { name: 'Menu' })).toHaveClass('lg:hidden');
      expect(screen.getByRole('button', { name: 'Menu' })).not.toHaveClass('md:hidden');
      expect(getMain()).toHaveClass('lg:flex');
    });

    it('lets a className replace the space after the brand', () => {
      render(
        <Navbar>
          <NavbarBrand className="mr-12" href="/">
            Acme
          </NavbarBrand>
        </Navbar>,
      );
      const brand = screen.getByRole('link', { name: 'Acme' });
      expect(brand).toHaveClass('mr-12');
      expect(brand).not.toHaveClass('mr-8');
    });

    it('marks the active item as the current page', () => {
      render(<NavbarDefault />);
      expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
        'aria-current',
        'page',
      );
      expect(screen.getByRole('link', { name: 'Team' })).not.toHaveAttribute('aria-current');
    });

    it('renders the child element with asChild', () => {
      render(
        <Navbar>
          <NavbarNav>
            <NavbarItem active asChild>
              <button type="button">Router link</button>
            </NavbarItem>
          </NavbarNav>
        </Navbar>,
      );
      const item = screen.getByRole('button', { name: 'Router link' });
      expect(item).toHaveClass('vero-navbar-link');
      expect(item).toHaveAttribute('aria-current', 'page');
    });

    it('stacks a sticky navbar on the navbar layer, below the overlays', () => {
      render(
        <Navbar sticky>
          <NavbarBrand href="/">Acme</NavbarBrand>
        </Navbar>,
      );
      expect(screen.getByRole('banner')).toHaveStyle({ zIndex: '40' });
    });

    it('takes the sticky z-index from configureZIndex, and a style override over that', () => {
      configureZIndex({ navbar: 900 });
      try {
        const { rerender } = render(
          <Navbar sticky>
            <NavbarBrand href="/">Acme</NavbarBrand>
          </Navbar>,
        );
        expect(screen.getByRole('banner')).toHaveStyle({ zIndex: '900' });
        rerender(
          <Navbar sticky style={{ zIndex: 5 }}>
            <NavbarBrand href="/">Acme</NavbarBrand>
          </Navbar>,
        );
        expect(screen.getByRole('banner')).toHaveStyle({ zIndex: '5' });
      } finally {
        resetZIndexConfig();
      }
    });

    it('leaves a navbar that is not sticky without a z-index', () => {
      render(
        <Navbar>
          <NavbarBrand href="/">Acme</NavbarBrand>
        </Navbar>,
      );
      expect(screen.getByRole('banner').style.zIndex).toBe('');
    });

    it('throws a helpful error outside a Navbar', () => {
      vi.spyOn(console, 'error').mockImplementation(() => {});
      expect(() => render(<NavbarBrand href="/">Acme</NavbarBrand>)).toThrow(
        'NavbarBrand must be used within a Navbar.',
      );
      vi.mocked(console.error).mockRestore();
    });
  });

  describe('Dropdowns', () => {
    it('toggles its panel with the button', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      const panel = document.getElementById(trigger.getAttribute('aria-controls')!);

      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(panel).not.toBeVisible();

      await user.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(panel).toBeVisible();

      await user.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes on Escape and returns focus to its button', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);
      await user.tab();
      expect(screen.getByRole('link', { name: 'All projects' })).toHaveFocus();

      await user.keyboard('{Escape}');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).toHaveFocus();
    });

    it('opens on Down or Up from its button, focusing the first or last link', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      trigger.focus();

      await user.keyboard('{ArrowDown}');
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByRole('link', { name: 'All projects' })).toHaveFocus();

      await user.keyboard('{Escape}');
      await user.keyboard('{ArrowUp}');
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByRole('link', { name: 'Archived' })).toHaveFocus();
    });

    it('moves through its links with the arrow keys, Home and End', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      const link = (name: string) => screen.getByRole('link', { name });
      await user.click(trigger);

      await user.keyboard('{ArrowDown}');
      expect(link('All projects')).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(link('Recent')).toHaveFocus();
      await user.keyboard('{End}');
      expect(link('Archived')).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(link('Archived')).toHaveFocus();
      await user.keyboard('{Home}');
      expect(link('All projects')).toHaveFocus();
      await user.keyboard('{ArrowUp}');
      expect(trigger).toHaveFocus();
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('moves between top-level items with Left, Right, Home and End', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const dashboard = screen.getByRole('link', { name: 'Dashboard' });
      const projects = screen.getByRole('button', { name: 'Projects' });
      const team = screen.getByRole('link', { name: 'Team' });
      dashboard.focus();

      await user.keyboard('{ArrowRight}');
      expect(projects).toHaveFocus();
      await user.keyboard('{End}');
      expect(team).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(team).toHaveFocus();
      await user.keyboard('{ArrowLeft}');
      expect(screen.getByRole('button', { name: 'Reports' })).toHaveFocus();
      await user.keyboard('{Home}');
      expect(dashboard).toHaveFocus();
    });

    it('keeps only one dropdown open', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const projects = screen.getByRole('button', { name: 'Projects' });
      const reports = screen.getByRole('button', { name: 'Reports' });

      await user.click(projects);
      await user.click(reports);
      expect(projects).toHaveAttribute('aria-expanded', 'false');
      expect(reports).toHaveAttribute('aria-expanded', 'true');
    });

    it('closes on a click outside', async () => {
      const user = userEvent.setup();
      render(
        <>
          <NavbarDefault />
          <p>Page content</p>
        </>,
      );
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);
      await user.click(screen.getByText('Page content'));
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes when focus moves out of it', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Reports' });
      await user.click(trigger);
      await user.tab(); // Usage
      await user.tab(); // Billing
      await user.tab(); // Team, outside the dropdown
      expect(screen.getByRole('link', { name: 'Team' })).toHaveFocus();
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes when one of its links is followed', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
      render(
        <Navbar>
          <NavbarNav>
            <NavbarDropdown label="More">
              <NavbarDropdownItem href="/a" onClick={onClick}>
                Page A
              </NavbarDropdownItem>
            </NavbarDropdown>
          </NavbarNav>
        </Navbar>,
      );
      const trigger = screen.getByRole('button', { name: 'More' });
      await user.click(trigger);
      await user.click(screen.getByRole('link', { name: 'Page A' }));
      expect(onClick).toHaveBeenCalledOnce();
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });
  });

  describe('Dropdowns above the breakpoint', () => {
    /* jsdom has no matchMedia; report every width query as matching, so the navbar is
       expanded and dropdown panels float in a portal. */
    const expand = () => {
      vi.stubGlobal(
        'matchMedia',
        vi.fn((query: string) => ({
          matches: true,
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        })),
      );
    };
    afterEach(() => vi.unstubAllGlobals());

    it('renders the open panel in a portal, outside the navbar', async () => {
      const user = userEvent.setup();
      expand();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);

      const panel = document.getElementById(trigger.getAttribute('aria-controls') as string);
      expect(panel).toBeVisible();
      expect(screen.getByRole('banner')).not.toContainElement(panel);
      expect(panel?.style.top).not.toBe('');
    });

    it('keeps the links in tab order after the button', async () => {
      const user = userEvent.setup();
      expand();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);

      await user.tab();
      expect(screen.getByRole('link', { name: 'All projects' })).toHaveFocus();
      await user.tab();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Archived' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Reports' })).toHaveFocus();
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('goes back to the button with Shift+Tab from the first link', async () => {
      const user = userEvent.setup();
      expand();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);
      await user.tab();
      await user.tab({ shift: true });
      expect(trigger).toHaveFocus();
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('follows a link in the panel, then closes', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
      expand();
      render(
        <Navbar>
          <NavbarNav>
            <NavbarDropdown label="Projects">
              <NavbarDropdownItem href="/recent" onClick={onClick}>
                Recent
              </NavbarDropdownItem>
            </NavbarDropdown>
          </NavbarNav>
        </Navbar>,
      );
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);
      await user.click(screen.getByRole('link', { name: 'Recent' }));
      expect(onClick).toHaveBeenCalledOnce();
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes on a press outside, and on Escape', async () => {
      const user = userEvent.setup();
      expand();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);
      await user.click(document.body);
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      await user.click(trigger);
      await user.tab();
      await user.keyboard('{Escape}');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).toHaveFocus();
    });
  });

  describe('Mobile menu', () => {
    /* happy-dom's viewport is 1024px wide, so report every width query as not matching,
       so the navbar is collapsed behind the menu button. */
    beforeEach(() => {
      vi.stubGlobal(
        'matchMedia',
        vi.fn((query: string) => ({
          matches: false,
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        })),
      );
    });
    afterEach(() => vi.unstubAllGlobals());

    const renderWithPage = () =>
      render(
        <>
          <Navbar>
            <NavbarBrand href="#">Brand</NavbarBrand>
            <NavbarNav>
              <NavbarItem href="#">Home</NavbarItem>
              <NavbarItem href="#">Team</NavbarItem>
            </NavbarNav>
            <NavbarActions>
              <NavbarAction icon={<Bell />} label="Notifications" />
            </NavbarActions>
          </Navbar>
          <main>
            <a href="#">Page link</a>
          </main>
        </>,
      );

    it('stacks the open panel on the navbar layer, unless style sets a z-index', async () => {
      const user = userEvent.setup();
      const { rerender } = render(
        <Navbar>
          <NavbarNav aria-label="Main">
            <NavbarItem href="#">Home</NavbarItem>
          </NavbarNav>
        </Navbar>,
      );
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      const panel = screen.getByRole('navigation', { name: 'Main' });
      expect(panel).toHaveStyle({ zIndex: '40' });
      rerender(
        <Navbar>
          <NavbarNav aria-label="Main" style={{ zIndex: 7 }}>
            <NavbarItem href="#">Home</NavbarItem>
          </NavbarNav>
        </Navbar>,
      );
      expect(screen.getByRole('navigation', { name: 'Main' })).toHaveStyle({ zIndex: '7' });
    });

    it('puts the menu button after the actions, as it appears', () => {
      renderWithPage();
      const toggle = screen.getByRole('button', { name: 'Menu' });
      const action = screen.getByRole('button', { name: 'Notifications' });
      expect(
        action.compareDocumentPosition(toggle) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });

    it('makes everything but the menu button and panel inert while open', async () => {
      const user = userEvent.setup();
      renderWithPage();
      const toggle = screen.getByRole('button', { name: 'Menu' });
      const brand = screen.getByRole('link', { name: 'Brand' });
      const action = screen.getByRole('button', { name: 'Notifications' });
      const pageLink = screen.getByRole('link', { name: 'Page link' });
      await user.click(toggle);

      expect(brand.closest('[inert]')).not.toBeNull();
      expect(action.closest('[inert]')).not.toBeNull();
      expect(pageLink.closest('[inert]')).not.toBeNull();
      expect(toggle.closest('[inert]')).toBeNull();
      expect(getMain().closest('[inert]')).toBeNull();
      expect(document.documentElement.style.overflow).toBe('hidden');

      await user.click(toggle);
      expect(document.querySelector('[inert]')).toBeNull();
      expect(document.documentElement.style.overflow).toBe('');
    });

    it('cycles Tab between the menu button and the panel', async () => {
      const user = userEvent.setup();
      renderWithPage();
      const toggle = screen.getByRole('button', { name: 'Menu' });
      await user.click(toggle);

      await user.tab();
      expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Team' })).toHaveFocus();
      await user.tab();
      expect(toggle).toHaveFocus();
      await user.tab({ shift: true });
      expect(screen.getByRole('link', { name: 'Team' })).toHaveFocus();
    });

    it('closes on Escape from the menu button', async () => {
      const user = userEvent.setup();
      renderWithPage();
      const toggle = screen.getByRole('button', { name: 'Menu' });
      await user.click(toggle);
      await user.keyboard('{Escape}');
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(toggle).toHaveFocus();
    });

    it('places the open panel below the bar', async () => {
      const user = userEvent.setup();
      renderWithPage();
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      expect(getMain().style.top).not.toBe('');
    });

    it('opens and closes the nav panel', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const toggle = screen.getByRole('button', { name: 'Menu' });
      expect(toggle).toHaveAttribute('aria-controls', getMain().id);
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(getMain()).toHaveAttribute('data-open', 'false');

      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      expect(getMain()).toHaveAttribute('data-open', 'true');
    });

    it('closes an open dropdown on the first Escape and the panel on the second', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const toggle = screen.getByRole('button', { name: 'Menu' });
      const projects = screen.getByRole('button', { name: 'Projects' });
      await user.click(toggle);
      await user.click(projects);

      await user.keyboard('{Escape}');
      expect(projects).toHaveAttribute('aria-expanded', 'false');
      expect(toggle).toHaveAttribute('aria-expanded', 'true');

      await user.keyboard('{Escape}');
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(toggle).toHaveFocus();
    });

    it('closes after a link is followed', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const toggle = screen.getByRole('button', { name: 'Menu' });
      await user.click(toggle);
      await user.click(screen.getByRole('link', { name: 'Team' }));
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });

    it('renders no menu button without a NavbarNav', () => {
      render(<NavbarMinimal />);
      expect(screen.queryByRole('button', { name: 'Menu' })).not.toBeInTheDocument();
    });

    it('moves through the whole panel with Up and Down', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const toggle = screen.getByRole('button', { name: 'Menu' });
      await user.click(toggle);
      const dashboard = screen.getByRole('link', { name: 'Dashboard' });
      const projects = screen.getByRole('button', { name: 'Projects' });

      await user.keyboard('{ArrowDown}');
      expect(dashboard).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(projects).toHaveFocus();
      // Down passes a closed dropdown rather than opening it.
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('button', { name: 'Reports' })).toHaveFocus();
      expect(projects).toHaveAttribute('aria-expanded', 'false');
      await user.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}');
      expect(toggle).toHaveFocus();
      // Up stops at the menu button rather than wrapping.
      await user.keyboard('{ArrowUp}');
      expect(toggle).toHaveFocus();
    });

    it('moves into and out of an open dropdown with Up and Down', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      const projects = screen.getByRole('button', { name: 'Projects' });
      await user.click(projects);
      expect(projects).toHaveAttribute('aria-expanded', 'true');

      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('link', { name: 'All projects' })).toHaveFocus();
      await user.keyboard('{ArrowDown}{ArrowDown}');
      expect(screen.getByRole('link', { name: 'Archived' })).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('button', { name: 'Reports' })).toHaveFocus();
      // Leaving the dropdown closes it, as Tab does, so Up comes back to its button.
      expect(projects).toHaveAttribute('aria-expanded', 'false');
      await user.keyboard('{ArrowUp}');
      expect(projects).toHaveFocus();
    });

    it('reaches the account items with Down, and jumps with Home and End', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      const signOut = screen.getByRole('button', { name: 'Sign out' });

      await user.keyboard('{End}');
      expect(signOut).toHaveFocus();
      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('button', { name: 'Settings' })).toHaveFocus();
      await user.keyboard('{ArrowDown}{ArrowDown}');
      expect(signOut).toHaveFocus();
      await user.keyboard('{Home}');
      expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveFocus();
    });
  });

  describe('Focus after choosing an item', () => {
    afterEach(() => vi.unstubAllGlobals());
    const collapse = () =>
      vi.stubGlobal(
        'matchMedia',
        vi.fn((query: string) => ({
          matches: false,
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        })),
      );

    it('returns focus to the dropdown button when a link in it is chosen', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Projects' });
      await user.click(trigger);
      await user.click(screen.getByRole('link', { name: 'Recent' }));
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).toHaveFocus();
    });

    it('keeps focus on a top-level link that is chosen', async () => {
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const team = screen.getByRole('link', { name: 'Team' });
      await user.click(team);
      expect(team).toHaveFocus();
    });

    it('returns focus to the menu button when a link in the small-screen panel is chosen', async () => {
      collapse();
      const user = userEvent.setup();
      render(<NavbarDefault />);
      const toggle = screen.getByRole('button', { name: 'Menu' });
      await user.click(toggle);
      await user.click(screen.getByRole('button', { name: 'Projects' }));
      await user.click(screen.getByRole('link', { name: 'Recent' }));
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(toggle).toHaveFocus();
    });

    it('leaves focus where the app moves it', async () => {
      const user = userEvent.setup();
      render(
        <>
          <a href="#main">Skip to main content</a>
          <Navbar>
            <NavbarNav>
              <NavbarDropdown label="Projects">
                <NavbarDropdownItem
                  href="#"
                  onClick={() => screen.getByRole('link', { name: 'Skip to main content' }).focus()}
                >
                  Recent
                </NavbarDropdownItem>
              </NavbarDropdown>
            </NavbarNav>
          </Navbar>
        </>,
      );
      await user.click(screen.getByRole('button', { name: 'Projects' }));
      await user.click(screen.getByRole('link', { name: 'Recent' }));
      expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveFocus();
    });

    it('lets the app move focus from a profile menu item', async () => {
      const user = userEvent.setup();
      render(
        <>
          <a href="#main">Skip to main content</a>
          <Navbar>
            <NavbarActions>
              <NavbarProfile name="Jane Doe">
                <NavbarProfileItem
                  onSelect={() =>
                    screen.getByRole('link', { name: 'Skip to main content' }).focus()
                  }
                >
                  Settings
                </NavbarProfileItem>
              </NavbarProfile>
            </NavbarActions>
          </Navbar>
        </>,
      );
      await user.click(screen.getByRole('button', { name: 'Jane Doe' }));
      await user.click(await screen.findByRole('menuitem', { name: 'Settings' }));
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
      // Radix returns focus after the menu closes, so let that run before checking.
      await new Promise(resolve => setTimeout(resolve, 10));
      expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveFocus();
    });
  });

  describe('NavbarAction', () => {
    const renderAction = (props: Record<string, unknown> = {}) =>
      render(
        <Navbar>
          <NavbarActions>
            <NavbarAction icon={<Bell />} label="Notifications" {...(props as object)} />
          </NavbarActions>
        </Navbar>,
      );

    it('includes the badge in its accessible name', () => {
      renderAction({ badge: 3 });
      expect(screen.getByRole('button', { name: 'Notifications (3)' })).toBeInTheDocument();
    });

    it('uses badgeLabel for screen readers when given', () => {
      renderAction({ badge: 3, badgeLabel: '3 unread' });
      expect(screen.getByRole('button', { name: 'Notifications (3 unread)' })).toBeInTheDocument();
    });

    it('caps large counts at 99+', () => {
      renderAction({ badge: 120 });
      expect(screen.getByRole('button', { name: 'Notifications (99+)' })).toBeInTheDocument();
    });

    it('hides the badge for zero', () => {
      renderAction({ badge: 0 });
      expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument();
      expect(screen.queryByText('0')).not.toBeInTheDocument();
    });

    it('renders a link when given an href', () => {
      renderAction({ href: '/help', label: 'Help' });
      expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute('href', '/help');
    });

    it('calls onClick', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      renderAction({ onClick });
      await user.click(screen.getByRole('button', { name: 'Notifications' }));
      expect(onClick).toHaveBeenCalledOnce();
    });
  });

  describe('NavbarProfile', () => {
    it('names its trigger after the user and shows initials without an avatar', () => {
      render(<NavbarDefault />);
      const trigger = screen.getByRole('button', { name: 'Jane Doe' });
      expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
      expect(trigger).toHaveTextContent('JD');
    });

    it('opens a menu headed by the name and email, and runs item actions', async () => {
      const user = userEvent.setup();
      const onSelect = vi.fn();
      render(
        <Navbar>
          <NavbarActions>
            <NavbarProfile email="jane@example.com" name="Jane Doe">
              <NavbarProfileItem onSelect={onSelect}>Sign out</NavbarProfileItem>
            </NavbarProfile>
          </NavbarActions>
        </Navbar>,
      );
      await user.click(screen.getByRole('button', { name: 'Jane Doe' }));

      const menu = await screen.findByRole('menu');
      expect(within(menu).getByText('jane@example.com')).toBeInTheDocument();
      await user.click(within(menu).getByRole('menuitem', { name: 'Sign out' }));
      expect(onSelect).toHaveBeenCalledOnce();
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    });

    it('closes on Tab and moves on to what follows the avatar button', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Navbar>
            <NavbarActions>
              <NavbarProfile name="Jane Doe">
                <NavbarProfileItem>Settings</NavbarProfileItem>
                <NavbarProfileItem>Sign out</NavbarProfileItem>
              </NavbarProfile>
            </NavbarActions>
          </Navbar>
          <a href="#">Page link</a>
        </>,
      );
      await user.click(screen.getByRole('button', { name: 'Jane Doe' }));
      await screen.findByRole('menu');
      await user.keyboard('{ArrowDown}');

      await user.tab();
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
      // Radix returns focus after the menu closes, so let that run before checking.
      await new Promise(resolve => setTimeout(resolve, 10));
      expect(screen.getByRole('link', { name: 'Page link' })).toHaveFocus();
    });

    it('closes on Shift+Tab and returns focus to the avatar button', async () => {
      const user = userEvent.setup();
      render(
        <Navbar>
          <NavbarActions>
            <NavbarProfile name="Jane Doe">
              <NavbarProfileItem>Settings</NavbarProfileItem>
            </NavbarProfile>
          </NavbarActions>
        </Navbar>,
      );
      const trigger = screen.getByRole('button', { name: 'Jane Doe' });
      await user.click(trigger);
      await screen.findByRole('menu');

      await user.tab({ shift: true });
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
    });

    it('skips disabled items', async () => {
      const user = userEvent.setup();
      const onSelect = vi.fn();
      render(
        <Navbar>
          <NavbarActions>
            <NavbarProfile name="Jane Doe">
              <NavbarProfileItem isDisabled onSelect={onSelect}>
                Billing
              </NavbarProfileItem>
            </NavbarProfile>
          </NavbarActions>
        </Navbar>,
      );
      await user.click(screen.getByRole('button', { name: 'Jane Doe' }));
      const item = await screen.findByRole('menuitem', { name: 'Billing' });
      expect(item).toHaveAttribute('data-disabled');
      await user.click(item);
      expect(onSelect).not.toHaveBeenCalled();
    });
  });

  describe('NavbarAction as a popover trigger', () => {
    it('opens the notifications list and counts unread ones on the badge', async () => {
      const user = userEvent.setup();
      const { container } = render(<NavbarWithActions />);
      const bell = screen.getByRole('button', { name: 'Notifications (3 unread)' });
      expect(bell).toHaveAttribute('aria-haspopup', 'dialog');

      await user.click(bell);
      const dialog = await screen.findByRole('dialog', { name: 'Notifications' });
      expectNoViolations(await axe(container));
      await user.click(
        within(dialog).getByRole('link', { name: /Maria Lopez commented on Q3 roadmap/ }),
      );
      expect(bell).toHaveAccessibleName('Notifications (2 unread)');

      await user.click(within(dialog).getByRole('button', { name: 'Mark all as read' }));
      expect(bell).toHaveAccessibleName('Notifications');

      await user.keyboard('{Escape}');
      expect(bell).toHaveAttribute('aria-expanded', 'false');
      expect(bell).toHaveFocus();
    });
  });

  describe('NavbarProfile switch and checkbox items', () => {
    it('toggles from the menu and keeps it open', async () => {
      const user = userEvent.setup();
      render(<NavbarProfileControls />);
      await user.click(screen.getByRole('button', { name: 'Jane Doe' }));
      const menu = await screen.findByRole('menu');

      const darkMode = within(menu).getByRole('menuitemcheckbox', { name: 'Dark mode' });
      expect(darkMode).toHaveAttribute('aria-checked', 'false');
      await user.click(darkMode);
      expect(darkMode).toHaveAttribute('aria-checked', 'true');
      expect(screen.getByRole('menu')).toBeInTheDocument();

      const updates = within(menu).getByRole('menuitemcheckbox', {
        name: 'Email me product updates',
      });
      expect(updates).toHaveAttribute('aria-checked', 'true');
      await user.keyboard('{End}{Enter}');
      expect(updates).toHaveAttribute('aria-checked', 'false');
    });

    it('shows as a switch and a checkbox in the nav panel', async () => {
      const user = userEvent.setup();
      render(<NavbarProfileControls />);
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      const account = within(getMain()).getByRole('list', { name: 'Account' });

      const darkMode = within(account).getByRole('switch', { name: 'Dark mode' });
      await user.click(darkMode);
      expect(darkMode).toHaveAttribute('aria-checked', 'true');

      const updates = within(account).getByRole('checkbox', { name: 'Email me product updates' });
      await user.click(updates);
      expect(updates).toHaveAttribute('aria-checked', 'false');
      // Toggling a setting leaves the panel open.
      expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'true');
    });
  });

  describe('with router links', () => {
    it('navigates without a page load and moves the current page with the route', async () => {
      const user = userEvent.setup();
      render(<NavbarRouterLinks />);
      const dashboard = within(getMain()).getByRole('link', { name: 'Dashboard' });
      const team = within(getMain()).getByRole('link', { name: 'Team' });
      expect(dashboard).toHaveAttribute('data-active', 'true');
      expect(screen.getByRole('link', { name: 'Vero' })).not.toHaveAttribute('aria-current');

      await user.click(team);
      expect(screen.getByText('/team')).toBeInTheDocument();
      expect(team).toHaveAttribute('aria-current', 'page');
      expect(team).toHaveAttribute('data-active', 'true');
      expect(dashboard).not.toHaveAttribute('aria-current');
      expect(dashboard).toHaveAttribute('data-active', 'false');
    });

    it('marks the dropdown active on one of its routes', async () => {
      const user = userEvent.setup();
      render(<NavbarRouterLinks />);
      const projects = within(getMain()).getByRole('button', { name: 'Projects' });
      expect(projects).not.toHaveAttribute('data-active', 'true');
      await user.click(projects);
      await user.click(screen.getByRole('link', { name: 'Recent' }));
      expect(screen.getByText('/projects/recent')).toBeInTheDocument();
      expect(projects).toHaveAttribute('data-active', 'true');
    });
  });

  describe('NavbarProfile renderTrigger', () => {
    const renderTrigger = vi.fn(({ initials, isOpen }: { initials: string; isOpen: boolean }) => (
      <span data-testid="custom">
        {initials} {isOpen ? 'open' : 'closed'}
      </span>
    ));

    const renderCustom = () =>
      render(
        <Navbar>
          <NavbarActions>
            <NavbarProfile name="Jane Doe" renderTrigger={renderTrigger}>
              <NavbarProfileItem>Sign out</NavbarProfileItem>
            </NavbarProfile>
          </NavbarActions>
        </Navbar>,
      );

    it('renders the custom content in a trigger named by the user', () => {
      renderCustom();
      const trigger = screen.getByRole('button', { name: 'Jane Doe' });
      expect(trigger).toContainElement(screen.getByTestId('custom'));
      expect(trigger).toHaveTextContent('JD closed');
      expect(trigger.querySelector('svg')).toBeNull();
    });

    it('passes the open state and still opens the menu', async () => {
      const user = userEvent.setup();
      renderCustom();
      const trigger = screen.getByRole('button', { name: 'Jane Doe' });
      await user.click(trigger);
      expect(await screen.findByRole('menu')).toBeInTheDocument();
      expect(trigger).toHaveTextContent('JD open');
      await user.keyboard('{Escape}');
      await waitFor(() => expect(trigger).toHaveTextContent('JD closed'));
    });

    it('turns the default chevron while the menu is open', async () => {
      const user = userEvent.setup();
      render(<NavbarMinimal />);
      const trigger = screen.getByRole('button', { name: 'Alex Kim' });
      expect(trigger).not.toHaveAttribute('aria-label');
      const chevron = trigger.querySelector('svg');
      expect(chevron).not.toHaveClass('rotate-180');
      await user.click(trigger);
      await screen.findByRole('menu');
      expect(chevron).toHaveClass('rotate-180');
    });
  });

  describe('NavbarProfile in the nav panel', () => {
    const renderWithNav = (onSelect = vi.fn()) =>
      render(
        <Navbar>
          <NavbarNav>
            <NavbarItem href="/">Home</NavbarItem>
          </NavbarNav>
          <NavbarActions>
            <NavbarProfile email="jane@example.com" name="Jane Doe">
              <NavbarProfileItem asChild>
                <a href="/profile">Profile</a>
              </NavbarProfileItem>
              <NavbarProfileSeparator />
              <NavbarProfileItem onSelect={onSelect}>Sign out</NavbarProfileItem>
              <NavbarProfileItem isDisabled onSelect={onSelect}>
                Billing
              </NavbarProfileItem>
            </NavbarProfile>
          </NavbarActions>
        </Navbar>,
      );

    const getAccount = () => within(getMain()).getByRole('list', { name: 'Account' });

    it('renders the name, email and items inside the nav panel', () => {
      renderWithNav();
      expect(within(getMain()).getByText('Jane Doe')).toBeInTheDocument();
      expect(within(getMain()).getByText('jane@example.com')).toBeInTheDocument();
      expect(within(getAccount()).getByRole('link', { name: 'Profile' })).toHaveAttribute(
        'href',
        '/profile',
      );
      expect(within(getAccount()).getByRole('button', { name: 'Sign out' })).toBeInTheDocument();
    });

    it('runs onSelect and closes the panel', async () => {
      const user = userEvent.setup();
      const onSelect = vi.fn();
      renderWithNav(onSelect);
      const toggle = screen.getByRole('button', { name: 'Menu' });
      await user.click(toggle);
      await user.click(within(getAccount()).getByRole('button', { name: 'Sign out' }));
      expect(onSelect).toHaveBeenCalledOnce();
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });

    it('disables disabled items', () => {
      renderWithNav();
      expect(within(getAccount()).getByRole('button', { name: 'Billing' })).toBeDisabled();
    });

    it('is not rendered without a NavbarNav', () => {
      render(<NavbarMinimal />);
      expect(screen.queryByRole('list', { name: 'Account' })).not.toBeInTheDocument();
    });

    it('has no violations with the panel open', async () => {
      const user = userEvent.setup();
      const { container } = renderWithNav();
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      expectNoViolations(await axe(container));
    });
  });

  describe('NavbarDropdown classes', () => {
    it('adds triggerClassName to the button and panelClassName to the panel', () => {
      render(
        <Navbar>
          <NavbarNav>
            <NavbarDropdown
              className="item-class"
              label="Projects"
              panelClassName="panel-class"
              triggerClassName="trigger-class"
            >
              <NavbarDropdownItem href="/p">All projects</NavbarDropdownItem>
            </NavbarDropdown>
          </NavbarNav>
        </Navbar>,
      );
      const trigger = screen.getByRole('button', { name: 'Projects' });
      expect(trigger).toHaveClass('vero-navbar-dropdown-trigger', 'trigger-class');
      expect(trigger.closest('li')).toHaveClass('vero-navbar-dropdown', 'item-class');
      const panel = document.getElementById(trigger.getAttribute('aria-controls') as string);
      expect(panel).toHaveClass('vero-navbar-dropdown-panel', 'panel-class');
      expect(trigger.closest('li')).not.toHaveAttribute('triggerClassName');
    });
  });

  describe('Overflow', () => {
    /* jsdom has no layout, so fake one: every top-level item is 100px wide, "More" is
       80px, the nav is `navWidth` wide and the menu button is hidden (the bar is
       expanded). */
    const fakeLayout = (navWidth: number) => {
      const getComputedStyle = window.getComputedStyle.bind(window);
      vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) => {
        const style = getComputedStyle(element, pseudo);
        if (!element.classList.contains('vero-navbar-toggle')) return style;
        return new Proxy(style, {
          get: (target, key) => {
            if (key === 'display') return 'none';
            const value = Reflect.get(target, key);
            return typeof value === 'function' ? value.bind(target) : value;
          },
        });
      });
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLElement,
      ) {
        const width = this.classList.contains('vero-navbar-more') ? 80 : 100;
        return { width } as DOMRect;
      });
      vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(function (
        this: HTMLElement,
      ) {
        return this.classList.contains('vero-navbar-nav') ? navWidth : 0;
      });
    };

    const renderNav = (navProps: Partial<NavbarNavProps> = {}) =>
      render(
        <Navbar>
          <NavbarNav {...navProps}>
            <NavbarItem href="/a">Alpha</NavbarItem>
            <NavbarItem href="/b">Bravo</NavbarItem>
            <NavbarItem active href="/c">
              Charlie
            </NavbarItem>
            <NavbarDropdown label="Delta">
              <NavbarDropdownItem href="/d1">Delta one</NavbarDropdownItem>
            </NavbarDropdown>
            <NavbarItem href="/e">Echo</NavbarItem>
          </NavbarNav>
        </Navbar>,
      );

    afterEach(() => vi.restoreAllMocks());

    it('keeps every item in the bar when they fit', () => {
      fakeLayout(500);
      renderNav();
      expect(screen.queryByRole('button', { name: 'More' })).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Echo' })).toBeInTheDocument();
    });

    it('moves the items that do not fit into a More dropdown', async () => {
      const user = userEvent.setup();
      fakeLayout(300);
      renderNav();
      // 300px holds "More" (80px) and two items; the other three move into "More".
      const list = within(getMain()).getAllByRole('list')[0];
      expect(within(list).getByRole('link', { name: 'Alpha' })).toBeInTheDocument();
      expect(within(list).getByRole('link', { name: 'Bravo' })).toBeInTheDocument();
      const more = screen.getByRole('button', { name: 'More' });
      // The closed panel hides the rest.
      expect(screen.queryByRole('link', { name: 'Charlie' })).not.toBeInTheDocument();

      await user.click(more);
      expect(screen.getByRole('link', { name: 'Charlie' })).toBeVisible();
      expect(screen.getByRole('link', { name: 'Echo' })).toBeVisible();
      expect(screen.getByRole('list', { name: 'Delta' })).toContainElement(
        screen.getByRole('link', { name: 'Delta one' }),
      );
    });

    it('renders custom More content, named by moreLabel', async () => {
      const user = userEvent.setup();
      const renderMoreTrigger = vi.fn(() => <span data-testid="dots">…</span>);
      fakeLayout(300);
      renderNav({ moreLabel: 'More pages', renderMoreTrigger });
      const more = screen.getByRole('button', { name: 'More pages' });
      expect(more).toContainElement(screen.getByTestId('dots'));
      expect(more.querySelector('svg')).toBeNull();
      expect(renderMoreTrigger).toHaveBeenLastCalledWith({
        label: 'More pages',
        isOpen: false,
        active: true,
      });
      await user.click(more);
      expect(renderMoreTrigger).toHaveBeenLastCalledWith({
        label: 'More pages',
        isOpen: true,
        active: true,
      });
      expect(screen.getByRole('link', { name: 'Charlie' })).toBeVisible();
    });

    it('adds moreTriggerClassName to the button and morePanelClassName to the panel', () => {
      fakeLayout(300);
      renderNav({ moreTriggerClassName: 'text-red-600', morePanelClassName: 'min-w-64' });
      const more = screen.getByRole('button', { name: 'More' });
      expect(more).toHaveClass('vero-navbar-dropdown-trigger', 'text-red-600');
      const panel = document.getElementById(more.getAttribute('aria-controls') as string);
      expect(panel).toHaveClass('vero-navbar-dropdown-panel', 'vero-navbar-more-panel', 'min-w-64');
    });

    it('turns the default chevron while the dropdown is open', async () => {
      const user = userEvent.setup();
      fakeLayout(300);
      renderNav();
      const more = screen.getByRole('button', { name: 'More' });
      expect(more).not.toHaveAttribute('aria-label');
      const chevron = more.querySelector('svg');
      expect(chevron).not.toHaveClass('rotate-180');
      await user.click(more);
      expect(chevron).toHaveClass('rotate-180');
    });

    it('marks More as active when the current page is inside it', () => {
      fakeLayout(300);
      renderNav();
      expect(screen.getByRole('button', { name: 'More' })).toHaveAttribute('data-active', 'true');
    });

    it('keeps trigger and panel classes off a dropdown group in More', () => {
      fakeLayout(300);
      render(
        <Navbar>
          <NavbarNav>
            <NavbarItem href="/a">Alpha</NavbarItem>
            <NavbarItem href="/b">Bravo</NavbarItem>
            <NavbarItem href="/c">Charlie</NavbarItem>
            <NavbarDropdown
              label="Delta"
              panelClassName="panel-class"
              triggerClassName="trigger-class"
            >
              <NavbarDropdownItem href="/d1">Delta one</NavbarDropdownItem>
            </NavbarDropdown>
          </NavbarNav>
        </Navbar>,
      );
      const group = screen
        .getByRole('list', { hidden: true, name: 'Delta' })
        .closest('li') as HTMLElement;
      expect(group).toHaveClass('vero-navbar-overflow-group');
      expect(group.outerHTML).not.toMatch(
        /trigger-class|panel-class|triggerclassname|panelclassname/i,
      );
    });

    it('fits again when the number of items changes', () => {
      fakeLayout(300);
      const nav = (labels: string[]) => (
        <Navbar>
          <NavbarNav>
            {labels.map(label => (
              <NavbarItem key={label} href={`/${label}`}>
                {label}
              </NavbarItem>
            ))}
          </NavbarNav>
        </Navbar>
      );
      const { rerender } = render(nav(['Alpha', 'Bravo', 'Charlie', 'Delta']));
      expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();

      // Two items fit in 300px, so "More" goes away.
      rerender(nav(['Alpha', 'Bravo']));
      expect(screen.queryByRole('button', { name: 'More' })).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Bravo' })).toBeInTheDocument();

      // Five don't: two stay in the bar and the rest move into "More".
      rerender(nav(['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo']));
      const list = within(getMain()).getAllByRole('list')[0];
      expect(within(list).getAllByRole('link')).toHaveLength(2);
      expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();
    });

    it('fits again when the items get wider without changing in number', () => {
      // Capture the ResizeObserver so the test can report a resize.
      const observed: Element[] = [];
      let notify = () => {};
      vi.stubGlobal(
        'ResizeObserver',
        class {
          constructor(callback: () => void) {
            notify = callback;
          }
          observe(target: Element) {
            observed.push(target);
          }
          unobserve() {}
          disconnect() {}
        },
      );
      fakeLayout(500);
      renderNav();
      // Five 100px items fit in 500px.
      expect(screen.queryByRole('button', { name: 'More' })).not.toBeInTheDocument();
      // The list is watched as well as the nav, since it's as wide as its items.
      const list = within(getMain()).getAllByRole('list')[0];
      expect(observed).toEqual(expect.arrayContaining([getMain(), list]));

      // The labels get longer, such as when a font loads: each item is now 150px.
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLElement,
      ) {
        return { width: this.classList.contains('vero-navbar-more') ? 80 : 150 } as DOMRect;
      });
      act(() => notify());
      // 500px holds "More" (80px) and two 150px items.
      expect(within(list).getAllByRole('link')).toHaveLength(2);
      expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();
      vi.unstubAllGlobals();
    });

    it('uses moreLabel for the dropdown', () => {
      fakeLayout(300);
      render(
        <Navbar>
          <NavbarNav moreLabel="Other pages">
            <NavbarItem href="/a">Alpha</NavbarItem>
            <NavbarItem href="/b">Bravo</NavbarItem>
            <NavbarItem href="/c">Charlie</NavbarItem>
            <NavbarItem href="/d">Delta</NavbarItem>
          </NavbarNav>
        </Navbar>,
      );
      expect(screen.getByRole('button', { name: 'Other pages' })).toBeInTheDocument();
    });
  });

  describe('getInitials', () => {
    it.each([
      ['Jane Doe', 'JD'],
      ['jane', 'J'],
      ['Mary Jane Watson', 'MW'],
      ['  ', ''],
    ])('%s → %s', (name, expected) => {
      expect(getInitials(name)).toBe(expected);
    });
  });
});

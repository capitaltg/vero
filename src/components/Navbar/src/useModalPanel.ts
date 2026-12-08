import { getInteractableElements } from '@/lib/focus';
import { useEffect, useLayoutEffect, useState } from 'react';

/**
 * Makes everything on the page `inert` except `keep` and their ancestors, so it can't be
 * focused, clicked or read by a screen reader. Returns a function that undoes it, leaving
 * alone anything that was already inert.
 */
function inertOthers(keep: Element[]): () => void {
  const changed: Element[] = [];
  keep.forEach(element => {
    let node: Element = element;
    while (node.parentElement && node !== document.body) {
      Array.from(node.parentElement.children).forEach(sibling => {
        if (keep.some(kept => sibling.contains(kept)) || sibling.hasAttribute('inert')) return;
        sibling.setAttribute('inert', '');
        changed.push(sibling);
      });
      node = node.parentElement;
    }
  });
  return () => changed.forEach(element => element.removeAttribute('inert'));
}

function isTextField(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
}

/**
 * While `active`, the small-screen nav panel behaves as a modal under the bar: the menu
 * button (now an X) and the panel are all that can be reached, by mouse, keyboard or
 * screen reader. Tab cycles from the button through the panel and back, Up and Down move
 * through the button and the panel as one list, Home and End jump to the panel's first and
 * last items, Escape closes the panel and returns focus to the button, and the page behind
 * doesn't scroll.
 *
 * Returns where the panel's top edge goes: the bottom of the navbar, which stays visible.
 */
export function useModalPanel({
  active,
  panel,
  toggle,
  onClose,
}: {
  active: boolean;
  panel: HTMLElement | null;
  toggle: HTMLElement | null;
  onClose: () => void;
}): number | undefined {
  const [top, setTop] = useState<number>();

  // Measure before paint, so the panel never shows in the wrong place. The panel is out of
  // the flow while open, so the navbar's bottom is the bar's.
  useLayoutEffect(() => {
    if (!active || !panel) return;
    const navbar = panel.closest('.vero-navbar') ?? panel.parentElement;
    if (!navbar) return;
    const update = () => setTop(Math.max(0, navbar.getBoundingClientRect().bottom));
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [active, panel]);

  useEffect(() => {
    if (!active || !panel || !toggle) return;

    const restoreInert = inertOthers([panel, toggle]);
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    // The button follows the panel in the page, and everything around them is inert, so
    // Tab would leave for the browser's toolbar. Step through them by hand instead.
    const handleKeyDown = (event: KeyboardEvent) => {
      // An open dropdown in the panel handles Escape first and marks it handled.
      if (event.defaultPrevented) return;
      if (event.key === 'Escape') {
        onClose();
        toggle.focus();
        return;
      }
      // Skip the links of closed dropdowns, which are in the page but `hidden`.
      const items = getInteractableElements(panel).filter(element => !element.closest('[hidden]'));
      const order = [toggle, ...items];
      const index = order.indexOf(document.activeElement as HTMLElement);
      if (event.key === 'Tab') {
        const step = event.shiftKey ? -1 : 1;
        const next = index === -1 ? order[0] : order[(index + step + order.length) % order.length];
        event.preventDefault();
        next.focus();
        return;
      }
      // The panel is one vertical list, so Up and Down step through it in page order: the
      // top-level items, the links of any open dropdown, and the account items. They stop
      // at the ends rather than wrapping. Text fields keep their own keys.
      if (index === -1 || isTextField(event.target)) return;
      const next = {
        ArrowDown: order[index + 1],
        ArrowUp: order[index - 1],
        Home: order[1],
        End: order[order.length - 1],
      }[event.key];
      if (!next) return;
      event.preventDefault();
      next.focus();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      root.style.overflow = previousOverflow;
      restoreInert();
    };
  }, [active, panel, toggle, onClose]);

  return top;
}

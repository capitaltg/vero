import { ArgTypes, HeaderMdx, Markdown, Stories } from '@storybook/blocks';
import {
  AudioLines,
  Bug,
  Check,
  Compass,
  PersonStanding,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentType, MouseEvent, ReactNode } from 'react';
import { cn } from '../../lib/utils';

// The id of the DocsSection a heading is in, used to prefix the heading's id.
const SectionIdContext = createContext<string | undefined>(undefined);

/**
 * How much of the top of the window the sticky "On this page" bar (`data-docs-sticky-bar`)
 * covers once it sticks, together with the sticky page title above it: the bar's sticky top
 * plus its height. 0 where the bar is hidden (wider than 900px) or the page has none.
 */
const getStickyOffset = () => {
  const bar = document.querySelector<HTMLElement>('[data-docs-sticky-bar]');
  if (!bar?.offsetParent) return 0;
  return (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight;
};

/**
 * Handles a click on an in-page link by scrolling smoothly to the element, stopping a little
 * below the sticky bar so the bar doesn't cover it.
 */
const scrollToElement = (event: MouseEvent<HTMLAnchorElement>, element: Element | null) => {
  event.preventDefault();
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - getStickyOffset() - 16;
  window.scrollTo({ top, behavior: 'smooth' });
};

/** A top-level DocsSection, found by its heading's id. */
const getSection = (id: string) => document.querySelector(`section[aria-labelledby="${id}"]`);

/** A heading's id, prefixed with its section's id, e.g. `accessibility-built-in`. */
const useHeadingId = (id: string) => {
  const sectionId = useContext(SectionIdContext);
  return sectionId ? `${sectionId}-${id}` : id;
};

interface DocsSectionProps {
  /** The anchor id, also used to label the section. */
  id: string;
  title: string;
  /** A sentence under the title saying what the section is for. */
  intro?: ReactNode;
  /**
   * `guidance` and `accessibility` set the section on a tinted panel with an icon by its
   * title (a compass, or a standing figure), so the advice on using the component well stands
   * out from the sections around it.
   */
  variant?: 'default' | 'guidance' | 'accessibility';
  className?: string;
  children: ReactNode;
}

const panelIcons = { guidance: Compass, accessibility: PersonStanding };

/**
 * A top-level section of a docs page (Try it, Guidance, Examples, Accessibility, API
 * reference). Its heading uses the docs pages' h2 style from `.storybook/preview.css`,
 * whose hairline and space above set the section apart, the same as a markdown `##`.
 *
 * The panel variants' heading is `sb-unstyled` and styled here instead: the panel replaces
 * the hairline, and Storybook's h2 styles would otherwise outrank these classes.
 */
export const DocsSection = ({
  id,
  title,
  intro,
  variant = 'default',
  className,
  children,
}: DocsSectionProps) => {
  const PanelIcon = variant === 'default' ? undefined : panelIcons[variant];

  return (
    // The intro's spacing is set from the section: Storybook's paragraph style outranks a
    // class on the paragraph itself.
    <section
      aria-labelledby={id}
      className={cn(
        '[&>h2+p]:mb-8 [&>h2+p]:mt-2.5',
        // The panel's background matches Storybook's sidebar (its light theme's `appBg`).
        PanelIcon &&
          'mt-16 rounded-lg border border-primary-200 bg-[#f6f9fc] px-4 pb-6 pt-1 sm:px-7 sm:pb-7',
        className,
      )}
    >
      {PanelIcon ? (
        <h2
          className="sb-unstyled m-0 flex items-center gap-2.5 pt-5 text-2xl font-semibold
            leading-normal tracking-[-0.02em] text-primary-600"
          id={id}
        >
          <PanelIcon className="h-6 w-6 shrink-0 text-primary-400" />
          {title}
        </h2>
      ) : (
        <h2 id={id}>{title}</h2>
      )}
      {intro ? <p className="max-w-3xl">{intro}</p> : null}
      <SectionIdContext.Provider value={id}>{children}</SectionIdContext.Provider>
    </section>
  );
};

/**
 * "On this page" links to the page's DocsSections, in page order, placed under the
 * component's description. They're styled as tabs in a bar that sticks to the top of the
 * window as the page scrolls, with the section being read underlined.
 *
 * It finds the sections itself, so pages don't have to list them and the links follow if the
 * sections are reordered or renamed.
 *
 * It shows only at 900px (56.25rem) and narrower, starting with an "Overview" tab that goes
 * back to the top. At that width the page title sticks above the bar too, shrinking as the
 * page scrolls (the styles are in `.storybook/preview.css`); the bar sticks just below it,
 * following its height. Wider than that, Storybook's own list (`docs.toc` in
 * `.storybook/preview.ts`) shows the same links in a column to the right; `preview.css`
 * hides that list at the same width, before it runs out of room.
 */
export const DocsOnThisPage = () => {
  const navRef = useRef<HTMLElement>(null);
  const [links, setLinks] = useState<{ id: string; title: string }[]>([]);
  const [activeId, setActiveId] = useState<string>();
  const [isStuck, setIsStuck] = useState(false);
  // The page title (its h1) and its height, which sets where the bar sticks.
  const titleRef = useRef<HTMLElement | null>(null);
  const [titleHeight, setTitleHeight] = useState(0);

  // The sections render in the same commit as this nav, so they're already in the page here,
  // and the links appear before the first paint. Sections inside a section (the API
  // reference's entries) are left out.
  useLayoutEffect(() => {
    const page = navRef.current?.closest('.sbdocs-content') ?? document;
    titleRef.current = page.querySelector<HTMLElement>('h1');
    const sections = Array.from(page.querySelectorAll('section[aria-labelledby]')).filter(
      section => !section.parentElement?.closest('section'),
    );
    setLinks(
      sections.flatMap(section => {
        const id = section.getAttribute('aria-labelledby') ?? '';
        const title = document.getElementById(id)?.textContent?.trim();
        return title ? [{ id, title }] : [];
      }),
    );
  }, []);

  // Follows the title's height, which changes if the window is resized or its font loads.
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return undefined;
    const observer = new ResizeObserver(() => setTitleHeight(title.offsetHeight));
    observer.observe(title, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);

  // The current section is the last one whose top has scrolled up to just below the bar. At
  // the bottom of the page it's the last section, which may be too short to get there. The
  // bar is stuck once its top reaches where it sticks, under the title.
  //
  // The title shrinks as the page scrolls, reaching its smaller size just as it sticks. Its
  // progress, from 0 at the top of the page to 1 where it sticks, goes in
  // `--docs-title-progress`, which `preview.css` turns into its size.
  useEffect(() => {
    if (!links.length) return undefined;
    const title = titleRef.current;
    // Where the title sticks: its distance from the top of the page, measured while it isn't
    // stuck. 64px is Storybook's space above it, for a page that loads already scrolled.
    let stickPoint = 64;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (title) {
        const titleTop = title.getBoundingClientRect().top;
        if (titleTop > 0.5) stickPoint = titleTop + window.scrollY;
        const progress = Math.min(Math.max(window.scrollY / stickPoint, 0), 1);
        title.style.setProperty('--docs-title-progress', progress.toFixed(3));
      }
      const line = getStickyOffset() + 32;
      let current: string | undefined;
      links.forEach(({ id }) => {
        const top = getSection(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = links[links.length - 1].id;
      setActiveId(current);
      const bar = navRef.current?.parentElement;
      if (bar) {
        const stickyTop = parseFloat(getComputedStyle(bar).top) || 0;
        setIsStuck(bar.getBoundingClientRect().top <= stickyTop + 0.5);
      }
    };
    // At most one update per frame, however often scroll events fire.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      title?.style.removeProperty('--docs-title-progress');
    };
  }, [links]);

  return (
    // The bar is this div rather than the nav, for two reasons. It's a direct child of the
    // docs page, so it can stick for the whole page (a sticky element stops at the end of its
    // parent). And Storybook sets its docs font on the elements it styles (div, p, li and so
    // on), not on the page, so the nav gets the font from here. The white background hides
    // the page as it scrolls under the bar.
    <div
      className="sticky top-0 z-10 bg-white pt-1 [@media(min-width:56.3125rem)]:hidden"
      data-docs-sticky-bar=""
      style={{ top: titleHeight }}
    >
      {/* The line under the tabs shows only once the bar is stuck. Before that, the first
          section's own line sits just below it, and two lines read as a mistake. */}
      <nav
        ref={navRef}
        aria-label="On this page"
        className={cn('border-b', isStuck ? 'border-gray-200' : 'border-transparent')}
      >
        {/* Scrolls sideways, rather than wrapping, when the tabs don't fit. */}
        <ul
          className="sb-unstyled m-0 flex list-none gap-6 overflow-x-auto p-0
            [scrollbar-width:none]"
        >
          {/* "Overview" (no id) goes back to the top, and is current until the first section
              reaches the bar. */}
          {[{ id: '', title: 'Overview' }, ...links].map(({ id, title }) => {
            const isActive = id === (activeId ?? '');
            return (
              <li key={id || 'overview'}>
                <a
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    `block whitespace-nowrap border-b-2 border-transparent pb-2.5 pt-3 text-sm
                    font-semibold text-gray-500 no-underline hover:text-gray-800`,
                    isActive && 'border-primary-400 text-primary-500 hover:text-primary-500',
                  )}
                  href={`#${id}`}
                  onClick={event => {
                    if (id) {
                      scrollToElement(event, getSection(id));
                      return;
                    }
                    event.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  {title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

interface DocsSubheadingProps {
  /**
   * The heading's id within its section. It's prefixed with the section's id, so
   * `built-in` in the Accessibility section becomes `accessibility-built-in`.
   */
  id: string;
  children: ReactNode;
}

/**
 * A heading inside a DocsSection, with an explicit id. It looks like a markdown `###`
 * heading, link icon included, but its id is prefixed with the section's id. That keeps
 * ids unique on pages that have their own headings with the same text, makes shared links
 * say which section they point to, and keeps links working if the heading is reworded.
 */
export const DocsSubheading = ({ id, children }: DocsSubheadingProps) => (
  <HeaderMdx as="h3" id={useHeadingId(id)}>
    {children}
  </HeaderMdx>
);

/**
 * A group of cards: side by side when there's room (DocsWhenToUse), or one above the other
 * (DocsA11yCards). The space around it is padding: the heading that follows is the first h3
 * at its level, so Storybook zeroes its top margin with a `:first-of-type` rule, and
 * Storybook's div style resets margins on this element.
 */
const DocsCardGroup = ({
  stacked = false,
  children,
}: {
  stacked?: boolean;
  children: ReactNode;
}) => <div className={cn('grid gap-4 pb-8 pt-2', !stacked && 'md:grid-cols-2')}>{children}</div>;

interface DocsCardConfig {
  id: string;
  title: string;
  Icon: LucideIcon;
  iconClassName: string;
  borderClassName: string;
}

/**
 * A card with a colored top border and a heading with an icon, then its content. The heading
 * gets a section-prefixed id like a DocsSubheading, so `guidance-when-to-use` and
 * `accessibility-built-in` keep the ids they had before they were cards, and links to them
 * still work. It's `sb-unstyled` because it's smaller than the page's other h3s.
 */
const DocsCard = ({
  config: { id, title, Icon, iconClassName, borderClassName },
  children,
}: {
  config: DocsCardConfig;
  children: ReactNode;
}) => {
  const headingId = useHeadingId(id);

  return (
    // Inline code wraps here like text. Storybook keeps it on one line as an inline block, so
    // a long snippet would run out of the card, or fill a line of its own once it wraps.
    // `li code` matches Storybook's selector, which would win a tie. Code blocks (`pre`) are
    // left alone and scroll inside the card.
    <div
      className={cn(
        `min-w-0 rounded-md border border-t-4 border-primary-200 bg-white px-5 pb-1 pt-4
        [&_li_:not(pre)>code]:inline [&_li_:not(pre)>code]:whitespace-normal
        [&_li_:not(pre)>code]:break-words`,
        borderClassName,
      )}
    >
      <h3
        className="sb-unstyled m-0 flex items-center gap-2 text-[1.0625rem] font-bold leading-normal
          text-primary-600"
        id={headingId}
      >
        <Icon
          className={cn('h-[1.125rem] w-[1.125rem] shrink-0', iconClassName)}
          strokeWidth={2.5}
        />
        {title}
      </h3>
      {children}
    </div>
  );
};

/** The "When to use" and "When to use something else" cards, in the Guidance section. */
export const DocsWhenToUse = ({ children }: { children: ReactNode }) => (
  <DocsCardGroup>{children}</DocsCardGroup>
);

const whenToUseCards = {
  use: {
    id: 'when-to-use',
    title: 'When to use',
    Icon: Check,
    iconClassName: 'text-success-500',
    borderClassName: 'border-t-success-500',
  },
  avoid: {
    id: 'when-to-use-something-else',
    title: 'When to use something else',
    Icon: X,
    iconClassName: 'text-danger-500',
    borderClassName: 'border-t-danger-500',
  },
} satisfies Record<string, DocsCardConfig>;

interface DocsWhenToUseCardProps {
  /** `use` for "When to use", `avoid` for "When to use something else". */
  kind: keyof typeof whenToUseCards;
  children: ReactNode;
}

/** One card in DocsWhenToUse: a green or red top border, and a check or a cross. */
export const DocsWhenToUseCard = ({ kind, children }: DocsWhenToUseCardProps) => (
  <DocsCard config={whenToUseCards[kind]}>{children}</DocsCard>
);

/**
 * The "Built in" and "Your responsibility" cards, in the Accessibility section, one above the
 * other. Their lists are long and often very different lengths, so side by side the shorter
 * card would be left mostly empty.
 */
export const DocsA11yCards = ({ children }: { children: ReactNode }) => (
  <DocsCardGroup stacked>{children}</DocsCardGroup>
);

const a11yCards = {
  'built-in': {
    id: 'built-in',
    title: 'Built in',
    Icon: ShieldCheck,
    iconClassName: 'text-primary-400',
    borderClassName: 'border-t-primary-400',
  },
  'your-responsibility': {
    id: 'your-responsibility',
    title: 'Your responsibility',
    Icon: UserCheck,
    iconClassName: 'text-warning-700',
    borderClassName: 'border-t-warning-400',
  },
} satisfies Record<string, DocsCardConfig>;

interface DocsA11yCardProps {
  /** `built-in` for what the component handles, `your-responsibility` for what the app must do. */
  kind: keyof typeof a11yCards;
  children: ReactNode;
}

/**
 * One card in DocsA11yCards: blue with a shield for what Vero handles, amber with a person
 * for what the team using the component has to do.
 */
export const DocsA11yCard = ({ kind, children }: DocsA11yCardProps) => (
  <DocsCard config={a11yCards[kind]}>{children}</DocsCard>
);

const screenReaderNamesCard = {
  id: 'screen-reader-names',
  title: 'What screen readers hear',
  Icon: AudioLines,
  iconClassName: 'text-gray-600',
  borderClassName: 'border-t-gray-500',
} satisfies DocsCardConfig;

interface DocsScreenReaderNamesProps {
  /**
   * One row per case: what's on the page (`when`), and the accessible name it gives the
   * control (`name`). A Description or Value column is added when any row has a `description`
   * or `value`. Keep each row matched by a test that checks it exactly, so the table can't
   * drift from the component.
   */
  rows: { when: ReactNode; name: string; description?: string; value?: string }[];
  /** A sentence above the table, when the default one doesn't fit the component. */
  children?: ReactNode;
}

/** A quoted cell, or a dash when the row has nothing there. */
const QuotedCell = ({ text }: { text?: string }) => (
  <td className="py-2 pr-4 align-top last:pr-0">
    {text ? (
      <>&ldquo;{text}&rdquo;</>
    ) : (
      <>
        <span aria-hidden="true">&mdash;</span>
        <span className="sr-only">None</span>
      </>
    )}
  </td>
);

/**
 * A card in DocsA11yCards with a table of the names a control is given in common cases, such
 * as "Start date March 14, 2024" in a FormItem. Readers can check their own markup against
 * it, and it shows what a label, `aria-label` or no label at all does to the name. When rows
 * have them, it also shows the description, such as hint text, and the value read. The table
 * scrolls sideways inside the card on narrow screens.
 */
export const DocsScreenReaderNames = ({ rows, children }: DocsScreenReaderNamesProps) => {
  const headingId = useHeadingId(screenReaderNamesCard.id);
  const hasValue = rows.some(row => row.value !== undefined);
  const hasDescription = rows.some(row => row.description !== undefined);

  return (
    <DocsCard config={screenReaderNamesCard}>
      {children ?? (
        <p>
          What screen readers read when focus reaches the control, as Chromium computes it: its name
          {hasValue ? ', then its value' : ''}
          {hasDescription ? ', and its description, such as hint text, after a pause' : ''}. They
          also say its role and state, such as &ldquo;button, collapsed&rdquo;, each in its own
          words.
        </p>
      )}
      <div className="mb-4 overflow-x-auto">
        <table
          aria-labelledby={headingId}
          className="sb-unstyled w-full border-collapse text-left text-sm leading-normal"
        >
          <thead>
            <tr className="border-b border-primary-200">
              <th className="py-2 pr-4 font-bold" scope="col">
                When
              </th>
              <th className="py-2 pr-4 font-bold last:pr-0" scope="col">
                Name read
              </th>
              {hasValue ? (
                <th className="py-2 pr-4 font-bold last:pr-0" scope="col">
                  Value read
                </th>
              ) : null}
              {hasDescription ? (
                <th className="py-2 font-bold" scope="col">
                  Description read
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ when, name, value, description }, index) => (
              <tr key={index} className="border-b border-gray-200 last:border-b-0">
                <td className="py-2 pr-4 align-top">{when}</td>
                <QuotedCell text={name} />
                {hasValue ? <QuotedCell text={value} /> : null}
                {hasDescription ? <QuotedCell text={description} /> : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DocsCard>
  );
};

/**
 * The note under the Accessibility cards that links to the component's open accessibility
 * issues, set off by a hairline with a bug icon. Its paragraphs' spacing is set here because
 * Storybook's paragraph style outranks a class on the paragraph itself.
 */
export const DocsA11yReview = ({ children }: { children: ReactNode }) => (
  <div className="flex gap-2 border-t border-primary-200 pt-4 [&_p:last-child]:mb-0 [&_p]:mt-0">
    <Bug aria-hidden className="mt-[0.4375rem] h-4 w-4 shrink-0 text-gray-500" />
    <div className="min-w-0">{children}</div>
  </div>
);

/**
 * The story file's stories, with space between them. Each story's heading uses the docs
 * pages' h3 style, under a small "Example" label. Tailwind can't see classes written in
 * MDX, so the styles live here.
 *
 * The first story in the file is left out: it's the playground, shown under "Try it".
 */
export const DocsExamples = () => (
  <div
    className={[
      // Space between stories. Each story is wrapped in a `.sb-anchor`.
      '[&_.sb-anchor+.sb-anchor]:mt-8 [&_.sb-anchor+.sb-anchor]:pt-4',
      // The "Example" label, before the heading rather than in it, so screen readers
      // don't announce it as part of the heading. The `/ ""` hides it from them.
      "[&_.sb-anchor]:before:mb-0.5 [&_.sb-anchor]:before:block [&_.sb-anchor]:before:font-mono [&_.sb-anchor]:before:text-[0.6875rem] [&_.sb-anchor]:before:font-medium [&_.sb-anchor]:before:uppercase [&_.sb-anchor]:before:tracking-[0.08em] [&_.sb-anchor]:before:text-gray-500 [&_.sb-anchor]:before:content-['Example'_/_'']",
      // The heading sits right under its label.
      '[&_.sb-anchor>h3]:mt-0',
    ].join(' ')}
  >
    {/* Our "Examples" heading replaces Storybook's. A string title, even an empty one, renders
        an <h2>; an element is rendered as it is, so an empty fragment renders nothing. */}
    <Stories includePrimary={false} title={<></>} />
  </div>
);

// Docgen info Storybook attaches to each component.
type Documented = ComponentType<never> & {
  displayName?: string;
  __docgenInfo?: { displayName?: string; description?: string };
};

const getName = (component: Documented) =>
  component.__docgenInfo?.displayName ?? component.displayName ?? 'Component';

const anchorId = (name: string) => `api-${name.toLowerCase()}`;

/** Removes JSDoc tags such as `@experimental`, which read as stray text in the docs. */
const getDescription = (component: Documented) =>
  (component.__docgenInfo?.description ?? '').replace(/^\s*@\w+\s*$/gm, '').trim();

// Removes Storybook's frame around the props table's rows (edge-cell borders, corner
// radius, shadow and outer margin), keeping the lines between rows, so the entry's box is
// the only frame. These need `!`: Storybook's table styles use doubled classes
// (`.css-x.css-x td`) and, for the corners, `tbody > tr:first-of-type > td:first-of-type`,
// which outrank a Tailwind class. Matching them without `!` would mean copying Storybook's
// selectors, which break if it changes its markup.
const flatTableClasses = [
  '[&_.docblock-argstable]:!m-0',
  '[&_.docblock-argstable_tbody]:![filter:none]',
  '[&_.docblock-argstable_td]:!rounded-none',
  '[&_.docblock-argstable_td:first-child]:!border-l-0',
  '[&_.docblock-argstable_td:last-child]:!border-r-0',
  '[&_.docblock-argstable_tr:last-child_td]:!border-b-0',
].join(' ');

/**
 * One component's entry: a box with a shaded header (a small "Component" label matching
 * the examples' "Example" label, the name in code font and its description) on top of
 * its props table.
 */
export const ApiEntry = ({ of }: { of: Documented }) => {
  const name = getName(of);
  const description = getDescription(of);

  return (
    <section
      aria-labelledby={anchorId(name)}
      className={`mt-8 overflow-hidden rounded-md border border-gray-200 ${flatTableClasses}`}
    >
      <div
        className="border-b border-gray-200 bg-gray-50 px-5 py-4 [&_p]:mb-0 [&_p]:mt-1.5
          [&_p]:text-sm [&_p]:text-gray-600"
      >
        <span
          aria-hidden="true"
          className="sb-unstyled mb-0.5 block font-mono text-[0.6875rem] font-medium uppercase
            tracking-[0.08em] text-gray-500"
        >
          Component
        </span>
        <h3
          className="sb-unstyled m-0 font-mono text-xl font-semibold text-gray-900"
          id={anchorId(name)}
        >
          {name}
        </h3>
        {description ? <Markdown>{description}</Markdown> : null}
      </div>
      <ArgTypes of={of} />
    </section>
  );
};

/**
 * The API reference for a component and its parts: links to each part, then an entry per
 * part with its description and props table.
 */
export const ApiReference = ({ components }: { components: Documented[] }) => (
  <>
    <nav aria-label="Components" className="flex flex-wrap gap-2">
      {components.map(component => {
        const name = getName(component);
        return (
          <a
            key={name}
            className="sb-unstyled rounded-full border border-gray-300 bg-white px-3 py-1 font-mono
              text-sm text-gray-800 no-underline hover:border-gray-500 hover:bg-gray-50"
            href={`#${anchorId(name)}`}
            onClick={event => scrollToElement(event, document.getElementById(anchorId(name)))}
          >
            {name}
          </a>
        );
      })}
    </nav>
    {components.map(component => (
      <ApiEntry key={getName(component)} of={component} />
    ))}
  </>
);

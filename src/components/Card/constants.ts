import { tw } from '@/lib/utils';
import { cva } from 'class-variance-authority';

/*
 * Sizes follow the USWDS card defaults (`$theme-card-*`): a 2px border, `lg` radius, 1.5rem
 * perimeter padding and 1rem between sections, split 0.5rem either side of each section
 * boundary. The media's corners are the card's radius less its border (`lg` 0.5rem less
 * 0.125rem is `md`), so they sit flush inside it.
 *
 * `Card` shares its `layout`, `mediaPosition` and `headerFirst` with its parts through
 * context, so each part picks its own classes below. The flag layout switches at `sm`
 * (640px), USWDS's `tablet` breakpoint.
 */

/*
 * A linked card (a `CardLink` in its title) highlights on hover, and shows the link's focus
 * ring around the whole card, which is the visible click target. The ring matches
 * `styles.focusRingVisible`.
 */
const cardLinkedClasses = tw`transition-[border-color,box-shadow]
has-[.vero-card-link:hover]:border-primary-400 has-[.vero-card-link:hover]:shadow-md
has-[.vero-card-link:focus-visible]:ring-[0.1875rem] has-[.vero-card-link:focus-visible]:ring-ring
has-[.vero-card-link:focus-visible]:ring-offset-[0.1875rem]
has-[.vero-card-link:focus-visible]:ring-offset-background`;

export const cardVariants = cva(
  tw`relative flex h-full flex-col rounded-lg border-2 border-muted bg-card text-card-foreground
  ${cardLinkedClasses}`,
  {
    variants: {
      layout: {
        default: '',
        flag: '',
      },
      mediaPosition: {
        left: '',
        right: '',
      },
    },
    compoundVariants: [
      // Every part but the media moves aside for the media's 15rem column.
      { layout: 'flag', mediaPosition: 'left', class: 'sm:[&>:not(.vero-card-media)]:ml-60' },
      { layout: 'flag', mediaPosition: 'right', class: 'sm:[&>:not(.vero-card-media)]:mr-60' },
    ],
    defaultVariants: {
      layout: 'default',
      mediaPosition: 'left',
    },
  },
);

export const cardHeaderClasses = tw`px-6 pb-2 pt-6 last:pb-6 [&>:first-child]:mt-0
[&>:last-child]:mb-0`;

export const cardTitleClasses = tw`m-0 text-xl font-bold leading-tight`;

/*
 * The `::after` overlay stretches the link over the whole card (the nearest positioned
 * ancestor), so the title stays the link's accessible name while the card is the click
 * target. The overlay is lifted with `z-[1]` above the media, whose frame is positioned and
 * would otherwise cover it. The footer, also `z-[1]` but later in the card, sits above the
 * overlay so its own controls stay clickable. The transparent outline from `outline-none`
 * shows in Windows High Contrast mode, where the card's ring doesn't.
 */
export const cardLinkClasses = tw`text-link no-underline after:absolute after:inset-0 after:z-[1]
after:rounded-lg after:content-[''] hover:underline focus-visible:outline-none`;

/* With no header, the section after the media gets the full perimeter padding. */
const afterMediaClasses = tw`[.vero-card-media:first-child+&]:pt-6`;

export const cardBodyClasses = tw`flex-1 px-6 py-2 first:pt-6 last:pb-6 ${afterMediaClasses}
[&>:first-child]:mt-0 [&>:last-child]:mb-0`;

export const cardFooterClasses = tw`relative z-[1] mt-auto px-6 pb-6 pt-2 first:pt-6
${afterMediaClasses}`;

/*
 * The media follows the header in the DOM but shows first, as USWDS requires for
 * accessibility. With `headerFirst` it drops back into DOM order, and its 0.5rem margins
 * add to the sections' 0.5rem padding for the usual 1rem either side.
 */
export const cardMediaVariants = cva('order-first', {
  variants: {
    variant: {
      default: '',
      inset: 'px-6 pt-6',
      exdent: '-mx-0.5 -mt-0.5',
    },
    layout: {
      default: '',
      flag: 'sm:absolute sm:inset-y-0 sm:m-0 sm:w-60',
    },
    mediaPosition: {
      left: '',
      right: '',
    },
    headerFirst: {
      true: 'order-none my-2',
      false: '',
    },
  },
  compoundVariants: [
    { variant: 'inset', headerFirst: true, class: 'pt-0' },
    { layout: 'flag', mediaPosition: 'left', class: 'sm:left-0' },
    { layout: 'flag', mediaPosition: 'right', class: 'sm:right-0' },
    { layout: 'flag', variant: 'inset', mediaPosition: 'left', class: 'sm:py-6 sm:pl-6 sm:pr-0' },
    { layout: 'flag', variant: 'inset', mediaPosition: 'right', class: 'sm:py-6 sm:pl-0 sm:pr-6' },
    { layout: 'flag', variant: 'exdent', class: 'sm:-inset-y-0.5' },
    { layout: 'flag', variant: 'exdent', mediaPosition: 'left', class: 'sm:-left-0.5' },
    { layout: 'flag', variant: 'exdent', mediaPosition: 'right', class: 'sm:-right-0.5' },
  ],
  defaultVariants: {
    variant: 'default',
    layout: 'default',
    mediaPosition: 'left',
    headerFirst: false,
  },
});

/*
 * The frame crops the media to `aspectRatio` and rounds the corners that meet the card's
 * edge: none for `inset` or after the header, the card's own radius for `exdent`.
 */
export const cardMediaFrameVariants = cva(
  tw`relative overflow-hidden bg-base-100 [&>*]:block [&>*]:size-full [&>*]:object-cover`,
  {
    variants: {
      aspectRatio: {
        auto: '',
        video: 'aspect-video',
        '4/3': 'aspect-[4/3]',
        square: 'aspect-square',
      },
      variant: {
        default: 'rounded-t-md',
        inset: '',
        exdent: 'rounded-t-lg',
      },
      layout: {
        default: '',
        flag: 'sm:aspect-auto sm:h-full',
      },
      mediaPosition: {
        left: '',
        right: '',
      },
      headerFirst: {
        true: 'rounded-none',
        false: '',
      },
    },
    compoundVariants: [
      {
        layout: 'flag',
        variant: 'default',
        mediaPosition: 'left',
        class: 'sm:rounded-none sm:rounded-l-md',
      },
      {
        layout: 'flag',
        variant: 'default',
        mediaPosition: 'right',
        class: 'sm:rounded-none sm:rounded-r-md',
      },
      {
        layout: 'flag',
        variant: 'exdent',
        mediaPosition: 'left',
        class: 'sm:rounded-none sm:rounded-l-lg',
      },
      {
        layout: 'flag',
        variant: 'exdent',
        mediaPosition: 'right',
        class: 'sm:rounded-none sm:rounded-r-lg',
      },
    ],
    defaultVariants: {
      aspectRatio: 'video',
      variant: 'default',
      layout: 'default',
      mediaPosition: 'left',
      headerFirst: false,
    },
  },
);

/*
 * USWDS shows one column below `tablet-lg` (880px), two up to `widescreen` (1400px) and
 * three beyond. The nearest Tailwind breakpoints are `md` (768px) and `xl` (1280px).
 * Spelled out per column count because Tailwind only generates literal class names.
 */
export const cardGroupVariants = cva('m-0 grid list-none grid-cols-1 gap-x-4 gap-y-8 p-0', {
  variants: {
    columns: {
      1: '',
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-2 xl:grid-cols-3',
      4: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    },
  },
  defaultVariants: {
    columns: 3,
  },
});

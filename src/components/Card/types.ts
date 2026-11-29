import { VariantProps } from 'class-variance-authority';
import { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { cardGroupVariants } from './constants';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `flag` puts the media in a column beside the content from 640px up, and stacks it on top
   * below that. It needs a `CardMedia`. Defaults to `default`.
   */
  layout?: 'default' | 'flag';
  /** Which side the media is on in the `flag` layout. Defaults to `left`. */
  mediaPosition?: 'left' | 'right';
  /** Shows the header above the media instead of below it. Defaults to `false`. */
  headerFirst?: boolean;
  /** The card's parts: `CardHeader`, `CardMedia`, `CardBody` and `CardFooter`, in that order. */
  children?: ReactNode;
  /** Classes for the card, merged after the defaults. */
  className?: string;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** The card's `CardTitle`, and any text that goes with it, such as a date. */
  children?: ReactNode;
  /** Classes for the header, merged after the defaults. */
  className?: string;
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * The heading level. Use the level after the heading the cards sit under, so the page's
   * outline doesn't skip a level. Defaults to `h3`.
   */
  headingLevel?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** The title text, or a `CardLink` to make the whole card a link. */
  children?: ReactNode;
  /** Classes for the heading, merged after the defaults. */
  className?: string;
}

export interface CardLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where the card links to. */
  href?: string;
  /**
   * Renders the child element instead of an `<a>`, passing it the card link's props. Use it for
   * router links: `<CardLink asChild><Link to="/keys">Florida Keys</Link></CardLink>`.
   * Defaults to `false`.
   */
  asChild?: boolean;
  /** The link text, which is the card's title. */
  children?: ReactNode;
  /** Classes for the link, merged after the defaults. */
  className?: string;
}

export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The media: usually an [Image](?path=/docs/data-display-image--docs), or a `<video>` or
   * `<iframe>`. It fills the frame and is cropped to fit.
   */
  children: ReactNode;
  /**
   * The frame's shape: `video` (16:9), `4/3`, `square`, or `auto` to use the media's own
   * height. A fixed shape keeps the cards in a row lined up. In the `flag` layout the media
   * fills the card's height instead from 640px up. Defaults to `video`.
   */
  aspectRatio?: 'video' | '4/3' | 'square' | 'auto';
  /**
   * `inset` keeps the media inside the card's padding. `exdent` runs it over the border to the
   * card's edge. Defaults to `default`, which fills the card's width inside the border.
   */
  variant?: 'default' | 'inset' | 'exdent';
  /** Classes for the media's wrapper, merged after the defaults. */
  className?: string;
}

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  /** The card's main text. It grows to fill the card, so footers in a row line up. */
  children?: ReactNode;
  /** Classes for the body, merged after the defaults. */
  className?: string;
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Actions for the card, such as a button. In a linked card they stay clickable above the
   * card's link.
   */
  children?: ReactNode;
  /** Classes for the footer, merged after the defaults. */
  className?: string;
}

export interface CardGroupProps
  extends HTMLAttributes<HTMLUListElement>,
    VariantProps<typeof cardGroupVariants> {
  /**
   * The most columns to show. Cards are in one column on small screens, two from 768px and
   * three from 1280px. With `4`, there are three from 1024px and four from 1280px. Defaults
   * to `3`.
   */
  columns?: 1 | 2 | 3 | 4;
  /** The cards. Each one is put in its own list item. */
  children: ReactNode;
  /** Classes for the list, merged after the defaults. */
  className?: string;
}

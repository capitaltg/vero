import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { warnExperimental } from '@/lib/experimental';
import React, { createContext, useContext, useEffect } from 'react';
import {
  cardBodyClasses,
  cardFooterClasses,
  cardHeaderClasses,
  cardLinkClasses,
  cardMediaFrameVariants,
  cardMediaVariants,
  cardTitleClasses,
  cardVariants,
} from '../constants';
import {
  CardBodyProps,
  CardFooterProps,
  CardHeaderProps,
  CardLinkProps,
  CardMediaProps,
  CardProps,
  CardTitleProps,
} from '../types';

type CardLayout = Required<Pick<CardProps, 'layout' | 'mediaPosition' | 'headerFirst'>>;

/** The card's layout options, which `CardMedia` needs to place and shape itself. */
const CardContext = createContext<CardLayout>({
  layout: 'default',
  mediaPosition: 'left',
  headerFirst: false,
});

/**
 * A bordered container for one item in a collection, such as an article or a service. Build
 * it from `CardHeader` (with a `CardTitle`), `CardMedia`, `CardBody` and `CardFooter`, in that
 * order: the media follows the header in the markup and is shown first. Put related cards in
 * a `CardGroup`.
 *
 * @experimental
 */
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { className, layout = 'default', mediaPosition = 'left', headerFirst = false, ...props },
    ref,
  ) => {
    useEffect(() => {
      warnExperimental('Card', '`Card`, `CardGroup` and the other card components are');
    }, []);

    return (
      <CardContext.Provider value={{ layout, mediaPosition, headerFirst }}>
        <div
          ref={ref}
          className={cn('vero-card', cardVariants({ layout, mediaPosition }), className)}
          data-component="card"
          {...props}
        />
      </CardContext.Provider>
    );
  },
);
Card.displayName = 'Card';

/**
 * The top of the card, for its `CardTitle` and any text that goes with it.
 *
 * @experimental
 */
const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('vero-card-header', cardHeaderClasses, className)} {...props} />
  ),
);
CardHeader.displayName = 'CardHeader';

/**
 * The card's heading. Put a `CardLink` in it to make the whole card a link.
 *
 * @experimental
 */
const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, headingLevel: HeadingTag = 'h3', ...props }, ref) => (
    <HeadingTag
      ref={ref}
      className={cn('vero-card-title', cardTitleClasses, className)}
      {...props}
    />
  ),
);
CardTitle.displayName = 'CardTitle';

/**
 * Makes the whole card a link. Put it in the `CardTitle`, so the title is the link's text.
 * Controls in `CardFooter` stay clickable; links in `CardBody` are covered by the card's
 * link, so keep other actions in the footer.
 *
 * @experimental
 */
const CardLink = React.forwardRef<HTMLAnchorElement, CardLinkProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';
    return (
      <Comp ref={ref} className={cn('vero-card-link', cardLinkClasses, className)} {...props} />
    );
  },
);
CardLink.displayName = 'CardLink';

/**
 * A frame for the card's image or video, cropped to `aspectRatio`. Put it after the
 * `CardHeader`: it's shown above the header unless the card sets `headerFirst`.
 *
 * @experimental
 */
const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(
  ({ className, variant = 'default', aspectRatio, children, ...props }, ref) => {
    const { layout, mediaPosition, headerFirst } = useContext(CardContext);
    const options = { variant, layout, mediaPosition, headerFirst };
    return (
      <div
        ref={ref}
        className={cn('vero-card-media', cardMediaVariants(options), className)}
        data-variant={variant}
        {...props}
      >
        <div className={cardMediaFrameVariants({ ...options, aspectRatio })}>{children}</div>
      </div>
    );
  },
);
CardMedia.displayName = 'CardMedia';

/**
 * The card's main text.
 *
 * @experimental
 */
const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('vero-card-body', cardBodyClasses, className)} {...props} />
));
CardBody.displayName = 'CardBody';

/**
 * The bottom of the card, for its actions.
 *
 * @experimental
 */
const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('vero-card-footer', cardFooterClasses, className)} {...props} />
  ),
);
CardFooter.displayName = 'CardFooter';

export { Card, CardBody, CardFooter, CardHeader, CardLink, CardMedia, CardTitle };

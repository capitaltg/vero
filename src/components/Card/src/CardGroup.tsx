import { cn } from '@/lib/utils';
import React from 'react';
import { cardGroupVariants } from '../constants';
import { CardGroupProps } from '../types';

/**
 * Lays out related cards in a responsive grid. It renders a list, as USWDS recommends, so
 * screen readers announce how many cards there are. Each card goes in its own list item.
 *
 * @experimental
 */
const CardGroup = React.forwardRef<HTMLUListElement, CardGroupProps>(
  ({ className, columns, children, ...props }, ref) => (
    <ul
      ref={ref}
      className={cn('vero-card-group', cardGroupVariants({ columns }), className)}
      // Safari drops a list's semantics when it's styled with `list-style: none`, and with
      // them the card count. The explicit role keeps them.
      role="list"
      {...props}
    >
      {React.Children.toArray(children).map((child, index) => (
        <li
          key={React.isValidElement(child) && child.key != null ? child.key : index}
          className="vero-card-group-item grid"
        >
          {child}
        </li>
      ))}
    </ul>
  ),
);
CardGroup.displayName = 'CardGroup';

export { CardGroup };

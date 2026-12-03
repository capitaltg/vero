import { expectNoViolations } from '@/test/utils';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { CardFlag } from '../demos/CardFlag';
import { CardGroupDefault } from '../demos/CardGroupDefault';
import { CardLinked } from '../demos/CardLinked';
import { CardMediaVariants } from '../demos/CardMediaVariants';
import { CardTextOnly } from '../demos/CardTextOnly';
import { Card, CardBody, CardHeader, CardLink, CardMedia, CardTitle } from './Card';
import { CardGroup } from './CardGroup';

const media = (props: Partial<React.ComponentProps<typeof CardMedia>> = {}) => (
  <CardMedia data-testid="media" {...props}>
    <img alt="" src="/image.jpg" />
  </CardMedia>
);

describe('Card', () => {
  describe('Accessibility', () => {
    it.each([
      ['a card group', CardGroupDefault],
      ['linked cards', CardLinked],
      ['flag cards', CardFlag],
      ['each media variant', CardMediaVariants],
      ['a card without media', CardTextOnly],
    ])('has no violations for %s', async (_, Demo) => {
      const { container } = render(<Demo />);
      expectNoViolations(await axe(container));
    });
  });

  it('keeps the header before the media in the DOM, and shows the media first', () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Title</CardTitle>
        </CardHeader>
        {media()}
        <CardBody>Body</CardBody>
      </Card>,
    );
    const parts = Array.from(screen.getByTestId('card').children);
    expect(parts[0]).toHaveClass('vero-card-header');
    expect(parts[1]).toHaveClass('vero-card-media', 'order-first');
    expect(parts[2]).toHaveClass('vero-card-body');
  });

  it('shows the media in DOM order with headerFirst', () => {
    render(<Card headerFirst>{media()}</Card>);
    const mediaElement = screen.getByTestId('media');
    expect(mediaElement).toHaveClass('order-none');
    expect(mediaElement.firstElementChild).toHaveClass('rounded-none');
  });

  it('makes room for the media beside the content in the flag layout', () => {
    const { rerender } = render(<Card data-testid="card" layout="flag" />);
    expect(screen.getByTestId('card')).toHaveClass('sm:[&>:not(.vero-card-media)]:ml-60');

    rerender(<Card data-testid="card" layout="flag" mediaPosition="right" />);
    expect(screen.getByTestId('card')).toHaveClass('sm:[&>:not(.vero-card-media)]:mr-60');
  });

  it('renders the title at the requested heading level, h3 by default', () => {
    render(
      <>
        <CardTitle>Default</CardTitle>
        <CardTitle headingLevel="h2">Level two</CardTitle>
      </>,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Default' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Level two' })).toBeInTheDocument();
  });

  describe('CardMedia', () => {
    it('renders its children in a 16:9 frame by default', () => {
      render(media());
      const frame = screen.getByTestId('media').firstElementChild;
      expect(frame).toHaveClass('aspect-video', 'rounded-t-md');
      expect(frame?.querySelector('img')).toHaveAttribute('src', '/image.jpg');
    });

    it('applies the requested variant and aspect ratio', () => {
      render(media({ aspectRatio: 'square', variant: 'inset' }));
      const mediaElement = screen.getByTestId('media');
      expect(mediaElement).toHaveAttribute('data-variant', 'inset');
      expect(mediaElement).toHaveClass('px-6', 'pt-6');
      expect(mediaElement.firstElementChild).toHaveClass('aspect-square');
      expect(mediaElement.firstElementChild).not.toHaveClass('rounded-t-md');
    });

    it('runs over the border with exdent', () => {
      render(media({ variant: 'exdent' }));
      const mediaElement = screen.getByTestId('media');
      expect(mediaElement).toHaveClass('-mx-0.5', '-mt-0.5');
      expect(mediaElement.firstElementChild).toHaveClass('rounded-t-lg');
    });

    it('fills a column on the side the card sets in the flag layout', () => {
      render(
        <Card layout="flag" mediaPosition="right">
          {media()}
        </Card>,
      );
      const mediaElement = screen.getByTestId('media');
      expect(mediaElement).toHaveClass('sm:absolute', 'sm:w-60', 'sm:right-0');
      expect(mediaElement.firstElementChild).toHaveClass('sm:h-full', 'sm:rounded-r-md');
    });
  });

  describe('CardLink', () => {
    it('makes the title the accessible name of the card link', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>
              <CardLink href="/keys">Florida Keys</CardLink>
            </CardTitle>
          </CardHeader>
        </Card>,
      );
      const link = screen.getByRole('link', { name: 'Florida Keys' });
      expect(link).toHaveAttribute('href', '/keys');
      expect(link).toHaveClass('vero-card-link');
      expect(screen.getByRole('heading', { name: 'Florida Keys' })).toContainElement(link);
    });

    it('renders its child instead of an anchor with asChild', () => {
      render(
        <CardLink asChild>
          <a data-router="true" href="/keys">
            Florida Keys
          </a>
        </CardLink>,
      );
      const link = screen.getByRole('link', { name: 'Florida Keys' });
      expect(link).toHaveAttribute('data-router', 'true');
      expect(link).toHaveClass('vero-card-link');
    });
  });
});

describe('CardGroup', () => {
  it('renders a list with one item per card, skipping empty children', () => {
    render(
      <CardGroup aria-label="Topics">
        <Card>One</Card>
        {null}
        {false}
        <Card>Two</Card>
      </CardGroup>,
    );
    const list = screen.getByRole('list', { name: 'Topics' });
    expect(list).toHaveAttribute('role', 'list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  });

  it('caps the column count at the requested maximum', () => {
    render(
      <CardGroup aria-label="Topics" columns={2}>
        <Card>One</Card>
      </CardGroup>,
    );
    const list = screen.getByRole('list', { name: 'Topics' });
    expect(list).toHaveClass('md:grid-cols-2');
    expect(list).not.toHaveClass('xl:grid-cols-3');
  });
});

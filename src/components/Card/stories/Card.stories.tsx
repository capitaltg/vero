import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../../Button';
import { Image } from '../../Image';
import { CardFlag } from '../demos/CardFlag';
import { CardGroupDefault } from '../demos/CardGroupDefault';
import { CardLinked } from '../demos/CardLinked';
import { CardMediaVariants } from '../demos/CardMediaVariants';
import { CardTextOnly } from '../demos/CardTextOnly';
import { images } from '../demos/images';
import sourceCodeFlag from '../demos/CardFlag.tsx?raw';
import sourceCodeGroupDefault from '../demos/CardGroupDefault.tsx?raw';
import sourceCodeLinked from '../demos/CardLinked.tsx?raw';
import sourceCodeMediaVariants from '../demos/CardMediaVariants.tsx?raw';
import sourceCodeTextOnly from '../demos/CardTextOnly.tsx?raw';
import { Card, CardBody, CardFooter, CardHeader, CardMedia, CardTitle } from '../src/Card';

const meta = {
  title: 'Data & Display/Card',
  component: Card,
  parameters: {
    docs: {
      description: {
        component:
          '⚠️ **Experimental** — exported for early feedback. The API may change, or these ' +
          'components may be removed, without a major version bump. Each export is tagged ' +
          '`@experimental`, and the first card to mount logs a one-time warning in ' +
          'development builds.\n\n' +
          'A bordered container for one item in a collection, such as an article or a ' +
          'service. Build it from `CardHeader` (with a `CardTitle`), `CardMedia`, `CardBody` ' +
          'and `CardFooter`, in that order: the media follows the header in the markup and ' +
          'is shown first. Put related cards in a `CardGroup`.',
      },
    },
  },
  // The docs page is Card.mdx, so there's no autodocs page.
  tags: ['experimental'],
  args: {
    layout: 'default',
    mediaPosition: 'left',
    headerFirst: false,
  },
  argTypes: {
    layout: {
      control: 'radio',
      options: ['default', 'flag'],
      table: {
        defaultValue: {
          summary: 'default',
        },
        type: {
          summary: 'default | flag',
        },
      },
    },
    mediaPosition: {
      control: 'radio',
      options: ['left', 'right'],
      table: {
        defaultValue: {
          summary: 'left',
        },
        type: {
          summary: 'left | right',
        },
      },
    },
    headerFirst: {
      control: 'boolean',
      table: {
        defaultValue: {
          summary: 'false',
        },
        type: {
          summary: 'boolean',
        },
      },
    },
    children: { control: false },
    className: { control: false },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Use the controls to try each option. The docs page shows it under "Try it"; keep it the
 * first story, since the Examples section skips the first one.
 */
export const Playground: Story = {
  render: args => (
    <div className="max-w-2xl">
      <Card {...args}>
        <CardHeader>
          <CardTitle>Design system principles</CardTitle>
        </CardHeader>
        <CardMedia>
          <Image alt="" src={images.design} />
        </CardMedia>
        <CardBody>
          <p>
            Build consistent, accessible interfaces with shared typography, color, spacing and
            component patterns.
          </p>
        </CardBody>
        <CardFooter>
          <Button variant="primary">Explore design</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

/**
 * Related cards in a `CardGroup`, which renders a list with each card in its own item. It
 * shows one column on small screens, two from 768px and three from 1280px. The images are
 * decorative (`alt=""`) because each title already names the topic.
 */
export const Group: Story = {
  render: () => <CardGroupDefault />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeGroupDefault,
        language: 'tsx',
      },
    },
  },
};

/**
 * A `CardLink` in the title makes the whole card a link, and the title is the link's text.
 * Hovering highlights the card, and keyboard focus shows a ring around it. The footer's
 * button stays separately clickable. For router links, use
 * `<CardLink asChild><Link to="…">…</Link></CardLink>`.
 */
export const Linked: Story = {
  render: () => <CardLinked />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeLinked,
        language: 'tsx',
      },
    },
  },
};

/**
 * `layout="flag"` puts the media in a column beside the content from 640px up; below that the
 * card stacks as usual. `mediaPosition="right"` puts the media on the right.
 */
export const Flag: Story = {
  render: () => <CardFlag />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeFlag,
        language: 'tsx',
      },
    },
  },
};

/**
 * `CardMedia`'s `variant`: `inset` keeps the media inside the card's padding and `exdent` runs
 * it over the border. `headerFirst` on the card shows the header above the media.
 */
export const MediaVariants: Story = {
  render: () => <CardMediaVariants />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeMediaVariants,
        language: 'tsx',
      },
    },
  },
};

/**
 * A card without media.
 */
export const TextOnly: Story = {
  render: () => <CardTextOnly />,
  parameters: {
    docs: {
      source: {
        code: sourceCodeTextOnly,
        language: 'tsx',
      },
    },
  },
};

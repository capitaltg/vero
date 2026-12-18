import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroupButton } from '../demos/RadioGroupButton';
import sourceCodeButton from '../demos/RadioGroupButton.tsx?raw';
import { RadioGroupButtonVertical } from '../demos/RadioGroupButtonVertical';
import sourceCodeButtonVertical from '../demos/RadioGroupButtonVertical.tsx?raw';
import { RadioGroupButtonWithSelection } from '../demos/RadioGroupButtonWithSelection';
import sourceCodeButtonWithSelection from '../demos/RadioGroupButtonWithSelection.tsx?raw';
import { RadioGroupDefault } from '../demos/RadioGroupDefault';
import sourceCodeDefault from '../demos/RadioGroupDefault.tsx?raw';
import { RadioGroupHorizontal } from '../demos/RadioGroupHorizontal';
import sourceCodeHorizontal from '../demos/RadioGroupHorizontal.tsx?raw';
import { RadioGroupSingleColumn } from '../demos/RadioGroupSingleColumn';
import sourceCodeSingleColumn from '../demos/RadioGroupSingleColumn.tsx?raw';
import { RadioGroupThreeColumns } from '../demos/RadioGroupThreeColumns';
import sourceCodeThreeColumns from '../demos/RadioGroupThreeColumns.tsx?raw';
import { RadioGroupTile } from '../demos/RadioGroupTile';
import sourceCodeTile from '../demos/RadioGroupTile.tsx?raw';
import { RadioGroupTileWithSelection } from '../demos/RadioGroupTileWithSelection';
import sourceCodeTileWithSelection from '../demos/RadioGroupTileWithSelection.tsx?raw';
import { RadioGroupVertical } from '../demos/RadioGroupVertical';
import sourceCodeVertical from '../demos/RadioGroupVertical.tsx?raw';
import { RadioGroupWithChildren } from '../demos/RadioGroupWithChildren';
import sourceCodeWithChildren from '../demos/RadioGroupWithChildren.tsx?raw';
import { RadioGroupWithChildrenRef } from '../demos/RadioGroupWithChildrenRef';
import sourceCodeWithChildrenRef from '../demos/RadioGroupWithChildrenRef.tsx?raw';
import { RadioGroupWithDescription } from '../demos/RadioGroupWithDescription';
import sourceCodeWithDescription from '../demos/RadioGroupWithDescription.tsx?raw';
import { RadioGroupWithDisabledOption } from '../demos/RadioGroupWithDisabledOption';
import sourceCodeWithDisabledOption from '../demos/RadioGroupWithDisabledOption.tsx?raw';
import { RadioGroupWithSelection } from '../demos/RadioGroupWithSelection';
import sourceCodeWithSelection from '../demos/RadioGroupWithSelection.tsx?raw';
import { RadioGroup } from '../src/RadioGroup';

const meta = {
  title: 'Inputs & Forms/RadioGroup',
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component:
          'RadioGroup lets users choose a single option from a list. Use it for mutually exclusive choices (e.g. payment method, shipping speed).\n\n**Two usage patterns:**\n- **Options:** Pass an `options` array; RadioGroup renders Radio items and applies layout (default, tile, or button variant, columns, orientation).\n- **Children:** Pass **Radio** components as `children` when you need custom layout or structure; wrap them in RadioGroup so they receive the correct context.\n\nWhen multiple RadioGroups appear on the same page with overlapping option values, give each group a unique `id` so input IDs stay unique (each radio input ID becomes `{id}-{option.value}`). You can override the input ID for a single option by passing an optional `id` on that option.',
      },
    },
  },
  argTypes: {
    id: {
      control: 'text',
      table: {
        type: { summary: 'string' },
      },
    },
    value: {
      control: 'text',
      type: { name: 'string', required: false },
    },
    onChange: {
      type: { name: 'function', required: true },
      action: 'selection changed',
    },
    options: {
      control: 'object',
      type: { name: 'array', value: { name: 'object', value: {} }, required: true },
    },
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      type: { name: 'string', required: false },
      table: {
        type: {
          summary: 'horizontal | vertical',
        },
      },
    },
    variant: {
      control: 'radio',
      options: ['default', 'tile', 'button'],
      type: { name: 'string', required: false },
      table: {
        type: {
          summary: 'default | tile | button',
        },
      },
    },
    columns: {
      control: 'radio',
      options: [1, 2, 3, 4],
      type: { name: 'number', required: false },
    },
    isDisabled: {
      control: 'boolean',
      type: { name: 'boolean', required: false },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    required: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
      },
    },
  },
  // The docs page is RadioGroup.mdx, so there's no autodocs page.
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

const tileOptions = [
  {
    value: 'startup',
    label: 'Startup',
    description: 'Perfect for new businesses and small teams',
  },
  {
    value: 'business',
    label: 'Business',
    description: 'For medium-sized businesses and growing teams',
  },
  {
    value: 'enterprise',
    label: 'Enterprise',
    description: 'For large organizations and enterprise teams',
  },
];

/**
 * Use the controls to try each option. The docs page shows it under "Try it"; keep it the
 * first story, since the Examples section skips the first one.
 */
export const Playground: Story = {
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
  },
};

/**
 * The default state of the RadioGroup component.
 * Shows a basic vertical radio group with no initial selection.
 */
export const Default: Story = {
  render: () => <RadioGroupDefault />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeDefault,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with a pre-selected value.
 * Demonstrates how the group appears with an initial selection.
 */
export const WithSelection: Story = {
  render: () => <RadioGroupWithSelection />,
  args: {
    options: defaultOptions,
    value: 'option2',
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithSelection,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with horizontal layout.
 * Shows radio options arranged in a horizontal line.
 */
export const Horizontal: Story = {
  render: () => <RadioGroupHorizontal />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    orientation: 'horizontal',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeHorizontal,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with vertical layout.
 * Shows radio options stacked vertically.
 */
export const Vertical: Story = {
  render: () => <RadioGroupVertical />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    orientation: 'vertical',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeVertical,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with tile variant.
 * Shows radio options as larger tiles with descriptions.
 */
export const Tile: Story = {
  render: () => <RadioGroupTile />,
  args: {
    options: tileOptions,
    value: '',
    onChange: () => {},
    variant: 'tile',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeTile,
        language: 'tsx',
      },
    },
  },
};

/**
 * Tile variant RadioGroup with a pre-selected value.
 * Demonstrates how tile radio options appear with an initial selection.
 */
export const TileWithSelection: Story = {
  render: () => <RadioGroupTileWithSelection />,
  args: {
    options: tileOptions,
    value: 'business',
    onChange: () => {},
    variant: 'tile',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeTileWithSelection,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with button variant.
 * Shows radio options styled as buttons.
 */
export const Button: Story = {
  render: () => <RadioGroupButton />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    variant: 'button',
    orientation: 'horizontal',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeButton,
        language: 'tsx',
      },
    },
  },
};

/**
 * Button variant RadioGroup with vertical layout.
 * Shows radio options styled as buttons arranged vertically.
 */
export const ButtonVertical: Story = {
  render: () => <RadioGroupButtonVertical />,
  args: {
    options: defaultOptions,
    value: '',
    onChange: () => {},
    variant: 'button',
    orientation: 'vertical',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeButtonVertical,
        language: 'tsx',
      },
    },
  },
};

/**
 * Button variant RadioGroup with a pre-selected value.
 * Demonstrates how button radio options appear with an initial selection.
 */
export const ButtonWithSelection: Story = {
  render: () => <RadioGroupButtonWithSelection />,
  args: {
    options: defaultOptions,
    value: 'option2',
    onChange: () => {},
    variant: 'button',
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeButtonWithSelection,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup in a single column layout.
 * Shows radio options stacked vertically in one column.
 */
export const SingleColumn: Story = {
  render: () => <RadioGroupSingleColumn />,
  args: {
    options: defaultOptions,
    columns: 1,
    value: '',
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeSingleColumn,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup in a three-column layout.
 * Demonstrates how radio options can be arranged in multiple columns.
 */
export const ThreeColumns: Story = {
  render: () => <RadioGroupThreeColumns />,
  args: {
    options: defaultOptions,
    columns: 3,
    value: '',
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeThreeColumns,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with Radio components as children.
 * Use this pattern when you need custom layout or structure instead of the options array.
 */
export const WithChildren: Story = {
  render: () => <RadioGroupWithChildren />,
  args: {
    value: 'yes',
    onChange: () => {},
    children: undefined, // Explicitly add children prop to satisfy required prop
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithChildren,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with Radio as children and a ref on one radio for focus control.
 * Demonstrates using a ref to programmatically focus a specific radio (e.g. for accessibility or after validation).
 */
export const WithChildrenAndRef: Story = {
  render: () => <RadioGroupWithChildrenRef />,
  args: {
    value: 'yes',
    onChange: () => {},
    children: undefined,
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithChildrenRef,
        language: 'tsx',
      },
    },
  },
};

/**
 * RadioGroup with descriptions in default variant.
 * Shows radio options with descriptions below each label.
 */
export const WithDescription: Story = {
  render: () => <RadioGroupWithDescription />,
  args: {
    options: [
      {
        value: 'option1',
        label: 'Option 1',
        description: 'This is a description for option 1 that provides additional context.',
      },
      {
        value: 'option2',
        label: 'Option 2',
        description: 'This is a description for option 2 that provides additional context.',
      },
      {
        value: 'option3',
        label: 'Option 3',
        description: 'This is a description for option 3 that provides additional context.',
      },
    ],
    value: '',
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithDescription,
        language: 'tsx',
      },
    },
  },
};

/**
 * A group with an option that's unavailable. The disabled option stays focusable and its
 * description says why. The arrow keys stop on it, so screen readers announce it as unavailable,
 * without selecting it, and the next arrow press moves on.
 */
export const WithDisabledOption: Story = {
  render: () => <RadioGroupWithDisabledOption />,
  args: {
    options: [],
    value: 'standard',
    onChange: () => {},
  },
  parameters: {
    docs: {
      source: {
        code: sourceCodeWithDisabledOption,
        language: 'tsx',
      },
    },
  },
};

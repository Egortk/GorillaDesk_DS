import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AccountIcon, Force, Matrix, MoreVerticalIcon, PlusIcon } from '../../docs/helpers';
import { Badge } from '../Badge/Badge';
import { Field } from '../Field/Field';
import {
  SegmentedControl,
  SegmentedControlDivider,
  SegmentedControlItem,
  type SegmentedControlItemVariant,
  type SegmentedControlProps,
  type SegmentedControlSize,
} from './SegmentedControl';

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  args: { 'aria-label': 'Calendar view', defaultValue: 'day', size: 'md', isFullWidth: false, isDisabled: false, children: null },
  parameters: { controls: { include: ['size', 'isFullWidth', 'isDisabled'] } },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma default: three items, a divider before the last one. */
function Calendar(props: Omit<SegmentedControlProps, 'children'>) {
  return (
    <SegmentedControl aria-label="Calendar view" defaultValue="day" {...props}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlDivider />
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  );
}

export const Playground: Story = { render: ({ children: _, ...args }) => <Calendar {...args} /> };

const SIZES = ['md', 'sm'] as const;

/** Figma size × disabled. */
export const Sizes: Story = {
  render: () => <Matrix rows={SIZES} cols={['default', 'disabled'] as const} render={(size, state) => <Calendar size={size} isDisabled={state === 'disabled'} />} />,
};

/** Figma fullWidth: items share the width of the container equally. */
export const FullWidth: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-(--space-lg)">
      {SIZES.map((size) => (
        <Calendar key={size} size={size} isFullWidth />
      ))}
      <Calendar isFullWidth isDisabled />
    </div>
  ),
};

const STATES = ['default', 'hover', 'active', 'focused', 'disabled'] as const;

function ItemMatrix({ size, variant }: { size: SegmentedControlSize; variant: SegmentedControlItemVariant }) {
  return (
    <Matrix
      rows={STATES}
      cols={['not selected', 'selected'] as const}
      render={(state, value) => (
        <Force state={state === 'disabled' ? 'default' : state} target="[data-shown]">
          <SegmentedControl aria-label={`${size} ${variant} ${state} ${value}`} size={size} defaultValue={value === 'selected' ? 'shown' : 'other'}>
            <SegmentedControlItem
              value="shown"
              variant={variant}
              isDisabled={state === 'disabled'}
              leadIcon={<PlusIcon />}
              badge={<Badge intent="neutral" emphasis={state === 'disabled' && value !== 'selected' ? 'subtle' : 'solid'}>16</Badge>}
              data-shown
            >
              Label
            </SegmentedControlItem>
            <SegmentedControlItem value="other">Other</SegmentedControlItem>
          </SegmentedControl>
        </Force>
      )}
    />
  );
}

/** Figma _segmentedItem: state × isSelected. hover / active / focused are forced with data attributes. */
export const States: Story = {
  render: () => (
    <div className="flex gap-(--space-3xl)">
      <ItemMatrix size="md" variant="default" />
      <ItemMatrix size="sm" variant="default" />
    </div>
  ),
};

/** variant=danger differs only while selected. */
export const DangerStates: Story = {
  render: () => (
    <div className="flex gap-(--space-3xl)">
      <ItemMatrix size="md" variant="danger" />
      <ItemMatrix size="sm" variant="danger" />
    </div>
  ),
};

/** The danger option turns the setting off as a whole; a divider sets it apart. */
export const TurnOff: Story = {
  render: function Render() {
    const [value, setValue] = useState('off');
    return (
      <SegmentedControl aria-label="Reminders" value={value} onChange={setValue}>
        <SegmentedControlItem value="email">Email</SegmentedControlItem>
        <SegmentedControlItem value="text">Text</SegmentedControlItem>
        <SegmentedControlItem value="both">Both</SegmentedControlItem>
        <SegmentedControlDivider />
        <SegmentedControlItem value="off" variant="danger">
          Off
        </SegmentedControlItem>
      </SegmentedControl>
    );
  },
};

/** Figma hasLeadIcon / hasLabel / hasBadge. An item without a label needs aria-label. */
export const Content: Story = {
  render: () => (
    <Matrix
      rows={['icon + label', 'icon only', 'badge'] as const}
      cols={SIZES}
      render={(content, size) => (
        <SegmentedControl aria-label={`${content} ${size}`} size={size} defaultValue="a">
          {(['a', 'b', 'c'] as const).map((value, i) => {
            const icon = [<PlusIcon key="i" />, <AccountIcon key="i" />, <MoreVerticalIcon key="i" />][i];
            const label = ['Add', 'Account', 'More'][i];
            if (content === 'icon only') return <SegmentedControlItem key={value} value={value} leadIcon={icon} aria-label={label} />;
            return (
              <SegmentedControlItem
                key={value}
                value={value}
                leadIcon={content === 'icon + label' ? icon : undefined}
                badge={content === 'badge' ? <Badge intent="neutral">{i + 1}</Badge> : undefined}
              >
                {label}
              </SegmentedControlItem>
            );
          })}
        </SegmentedControl>
      )}
    />
  ),
};

/** In a Field the label names the control. */
export const InField: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-(--space-lg)">
      <Field label="Reminders" labelPosition="side" description="How customers hear about the visit">
        <Calendar aria-label={undefined} />
      </Field>
      <Field label="Disabled" labelPosition="side" isDisabled>
        <Calendar aria-label={undefined} />
      </Field>
    </div>
  ),
};

/** Dark theme. */
export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex gap-(--space-3xl) bg-environment-surface-default p-(--space-xl)">
      <ItemMatrix size="md" variant="default" />
      <ItemMatrix size="md" variant="danger" />
    </div>
  ),
};

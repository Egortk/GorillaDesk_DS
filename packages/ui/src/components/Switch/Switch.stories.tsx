import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Force, Matrix } from '../../docs/helpers';
import { Switch, type SwitchProps } from './Switch';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  args: { children: 'Label', description: 'Description', variant: 'default', labelVariant: 'default', size: 'md', shape: 'square', isDisabled: false },
  parameters: { controls: { include: ['children', 'description', 'variant', 'labelVariant', 'size', 'shape', 'isDisabled'] } },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES = ['default', 'hover', 'active', 'focused', 'disabled'] as const;
const VALUES = ['unchecked', 'checked'] as const;

function StateMatrix(props: Pick<SwitchProps, 'variant' | 'labelVariant' | 'size' | 'shape'>) {
  return (
    <Matrix
      rows={STATES}
      cols={VALUES}
      render={(state, value) => (
        <Force state={state === 'disabled' ? 'default' : state}>
          <Switch {...props} isSelected={value === 'checked'} isDisabled={state === 'disabled'} description="Description">
            Label
          </Switch>
        </Force>
      )}
    />
  );
}

/** Figma state × value for variant=default. hover / active / focused are forced with data attributes. */
export const States: Story = { render: () => <StateMatrix /> };

/** variant=success: green track while on. */
export const Success: Story = { render: () => <StateMatrix variant="success" /> };

/** labelVariant=colored: the label takes the track colour while on. */
export const ColoredLabel: Story = {
  render: () => (
    <div className="flex gap-(--space-3xl)">
      <StateMatrix labelVariant="colored" />
      <StateMatrix labelVariant="colored" variant="success" />
    </div>
  ),
};

/** size × shape. */
export const SizesAndShapes: Story = {
  render: () => (
    <Matrix
      rows={['md', 'sm'] as const}
      cols={['square', 'pill'] as const}
      render={(size, shape) => (
        <div className="flex flex-col items-end gap-(--space-lg)">
          <Switch size={size} shape={shape} description="Description">
            Label
          </Switch>
          <Switch size={size} shape={shape} defaultSelected description="Description">
            Label
          </Switch>
        </div>
      )}
    />
  ),
};

/** Figma hasLabel / hasDescription. Without a label the switch needs aria-label. */
export const Content: Story = {
  render: () => (
    <div className="flex flex-col items-end gap-(--space-lg)">
      <Switch aria-label="No label" />
      <Switch>Label only</Switch>
      <Switch description="Text a reminder the day before">Label and description</Switch>
    </div>
  ),
};

/** A working example: the change applies at once. */
export const Interactive: Story = {
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <div className="flex flex-col items-end gap-(--space-md)">
        <Switch isSelected={on} onChange={setOn} description={on ? 'Customers get a text the day before' : 'No reminders are sent'}>
          Visit reminders
        </Switch>
      </div>
    );
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Force, Matrix } from '../../docs/helpers';
import { Field } from '../Field/Field';
import { NumberField } from './NumberField';

const meta = {
  title: 'Components/NumberField',
  component: NumberField,
  args: { placeholder: '0', 'aria-label': 'Quantity', minValue: 0, isDisabled: false, isReadOnly: false, isInvalid: false },
  decorators: [(Story) => <div className="w-60">{Story()}</div>],
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const STATES = ['default', 'hover', 'focused', 'disabled', 'readonly', 'invalid', 'invalid-hover', 'invalid-focused'] as const;

/** Figma: 8 states × filled. Plus a column with both addons. */
export const States: Story = {
  decorators: [(Story) => Story()],
  render: () => (
    <Matrix
      rows={STATES}
      cols={['empty', 'filled', 'addons'] as const}
      render={(state, col) => {
        const force = state.endsWith('hover') ? 'hover' : state.endsWith('focused') ? 'focused' : 'default';
        return (
          <div className="w-60">
            <Force state={force} target=".group">
              <NumberField
                aria-label={`${state} ${col}`}
                placeholder="0"
                minValue={0}
                defaultValue={col === 'empty' ? undefined : 4}
                startAddon={col === 'addons' ? '$' : undefined}
                endAddon={col === 'addons' ? 'USD' : undefined}
                isDisabled={state === 'disabled'}
                isReadOnly={state === 'readonly'}
                isInvalid={state.startsWith('invalid')}
              />
            </Force>
          </div>
        );
      }}
    />
  ),
};

/** Formatting and limits come from React Aria: formatOptions, minValue, maxValue, step. */
export const Formats: Story = {
  render: function Render() {
    const [hours, setHours] = useState(1.5);
    return (
      <div className="flex flex-col gap-(--space-section-xs)">
        <NumberField aria-label="Price" defaultValue={49.9} minValue={0} step={0.1} formatOptions={{ style: 'currency', currency: 'USD' }} />
        <NumberField aria-label="Duration" value={hours} onChange={setHours} minValue={0} maxValue={12} step={0.5} endAddon="hrs" />
        <NumberField aria-label="Discount" defaultValue={0.15} minValue={0} maxValue={1} step={0.05} formatOptions={{ style: 'percent' }} />
        <NumberField aria-label="Visits" defaultValue={3} minValue={1} maxValue={10} startAddon="×" />
      </div>
    );
  },
};

/** Inside Field: label, required, helper and state come from Field. */
export const InField: Story = {
  decorators: [(Story) => <div className="w-130">{Story()}</div>],
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Field label="Technicians" isRequired description="How many people go to the job">
        <NumberField placeholder="0" minValue={1} />
      </Field>
      <Field label="Duration" labelPosition="side" isInvalid errorMessage="Up to 12 hours">
        <NumberField defaultValue={14} minValue={0} endAddon="hrs" />
      </Field>
    </div>
  ),
};

/** Dark theme. */
export const Dark: Story = {
  decorators: [(Story) => Story()],
  render: () => (
    <div data-theme="dark" className="flex w-80 flex-col gap-(--space-section-xs) bg-environment-surface-default p-(--space-xl)">
      <NumberField aria-label="Empty" placeholder="0" minValue={0} />
      <NumberField aria-label="Filled" defaultValue={4} startAddon="$" />
      <NumberField aria-label="Invalid" defaultValue={4} isInvalid />
      <NumberField aria-label="Read-only" defaultValue={4} isReadOnly />
      <NumberField aria-label="Disabled" defaultValue={4} isDisabled />
    </div>
  ),
};

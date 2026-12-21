import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Field } from '../Field/Field';
import { TimeInput } from './TimeInput';

const meta = {
  title: 'Components/TimeInput',
  component: TimeInput,
  args: { label: 'Start time', description: 'Local time of the customer', defaultValue: '09:00', minuteStep: 5 },
} satisfies Meta<typeof TimeInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Figma `Time`: default, disabled, readOnly, invalid. */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-2xl)">
      <TimeInput label="Default" defaultValue="09:00" description="Helper text" />
      <TimeInput label="Disabled" defaultValue="09:00" description="Helper text" isDisabled />
      <TimeInput label="Read-only" defaultValue="14:30" description="Helper text" isReadOnly />
      <TimeInput label="Invalid" defaultValue="09:00" description="Helper text" errorMessage="Choose a time after 10:00 AM" isInvalid isRequired />
    </div>
  ),
};

/** Shows 00 00 AM; the value stays null until an hour is picked. */
export const Empty: Story = {
  render: function EmptyStory() {
    const [time, setTime] = useState<string | null>(null);
    return (
      <div className="flex flex-col items-start gap-(--space-md)">
        <TimeInput label="Start time" isRequired value={time} onChange={setTime} description={`Value: ${time ?? 'null'}`} />
        <Button size="sm" onPress={() => setTime(null)}>
          Clear
        </Button>
      </div>
    );
  },
};

export const LabelSide: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-md)">
      <TimeInput label="Start time" labelPosition="side" defaultValue="09:00" isRequired />
      <TimeInput label="End time" labelPosition="side" defaultValue="17:30" description="Local time of the customer" />
    </div>
  ),
};

/** Two fields under one label: a Field names the group, each field has its own aria-label. */
export const Range: Story = {
  render: () => (
    <Field label="Working hours" description="Both on the same day">
      <div className="flex flex-wrap gap-(--space-md)">
        <TimeInput aria-label="From" defaultValue="09:00" />
        <TimeInput aria-label="To" defaultValue="17:00" />
      </div>
    </Field>
  ),
};

/** 09:07 is between the steps, so it is added to the minutes menu. */
export const MinuteStep: Story = {
  render: () => <TimeInput label="Every 15 minutes" defaultValue="09:07" minuteStep={15} />,
};

export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex flex-col gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)">
      <TimeInput label="Default" defaultValue="09:00" description="Helper text" />
      <TimeInput label="Disabled" defaultValue="09:00" isDisabled />
      <TimeInput label="Invalid" defaultValue="09:00" errorMessage="Choose a time after 10:00 AM" isInvalid />
    </div>
  ),
};

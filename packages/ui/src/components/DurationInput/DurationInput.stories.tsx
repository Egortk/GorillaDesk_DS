import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Field } from '../Field/Field';
import { TimeInput } from '../TimeInput/TimeInput';
import { DurationInput } from './DurationInput';

const meta = {
  title: 'Components/DurationInput',
  component: DurationInput,
  args: { label: 'Duration', description: 'Without travel time', defaultValue: 90, minuteStep: 5 },
} satisfies Meta<typeof DurationInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Figma `TimeDuration`: default, disabled, readOnly, invalid. */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-2xl)">
      <DurationInput label="Default" defaultValue={90} description="Helper text" />
      <DurationInput label="Disabled" defaultValue={90} description="Helper text" isDisabled />
      <DurationInput label="Read-only" defaultValue={45} description="Helper text" isReadOnly />
      <DurationInput label="Invalid" defaultValue={0} description="Helper text" errorMessage="Choose at least 5 minutes" isInvalid isRequired />
    </div>
  ),
};

/** Shows 00 00; the first choice in either menu sets the value. */
export const Empty: Story = {
  render: function EmptyStory() {
    const [minutes, setMinutes] = useState<number | null>(null);
    return (
      <div className="flex flex-col items-start gap-(--space-md)">
        <DurationInput label="Duration" isRequired value={minutes} onChange={setMinutes} description={`Value: ${minutes ?? 'null'}`} />
        <Button size="sm" onPress={() => setMinutes(null)}>
          Clear
        </Button>
      </div>
    );
  },
};

export const LabelSide: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-md)">
      <DurationInput label="Job" labelPosition="side" defaultValue={120} isRequired />
      <DurationInput label="Travel" labelPosition="side" defaultValue={25} description="One way" />
    </div>
  ),
};

/** Two fields under one label: a Field names the group, each field has its own aria-label. */
export const WithTime: Story = {
  render: () => (
    <Field label="Visit" description="Start and duration">
      <div className="flex flex-wrap gap-(--space-md)">
        <TimeInput aria-label="Start" defaultValue="09:00" />
        <DurationInput aria-label="Duration" defaultValue={90} />
      </div>
    </Field>
  ),
};

/** 26 h 07 m: an hour above 23 and a minute between the steps are added to the menus. */
export const OutsideOptions: Story = {
  render: () => <DurationInput label="Every 15 minutes" defaultValue={26 * 60 + 7} minuteStep={15} />,
};

export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex flex-col gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)">
      <DurationInput label="Default" defaultValue={90} description="Helper text" />
      <DurationInput label="Disabled" defaultValue={90} isDisabled />
      <DurationInput label="Invalid" defaultValue={0} errorMessage="Choose at least 5 minutes" isInvalid />
    </div>
  ),
};

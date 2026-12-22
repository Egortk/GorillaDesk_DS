import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { DateRange } from '../../lib/date';
import { Calendar } from './Calendar';

// A fixed today keeps the pictures the same every day.
const today = '2026-12-22';

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  args: { 'aria-label': 'Visit date', today, defaultValue: '2026-12-16' },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Figma `range=true`. Click a start and an end, or drag. */
export const Range: Story = {
  render: function RangeStory() {
    const [range, setRange] = useState<DateRange>({ start: '2026-12-08', end: '2026-12-17' });
    return (
      <div className="flex flex-col gap-(--space-md) font-ui text-body-sm text-content-neutral-text-default">
        <Calendar range aria-label="Period" today={today} value={range} onChange={setRange} />
        {range.start} … {range.end}
      </div>
    );
  },
};

/** Days grow with the container. */
export const FullWidth: Story = {
  render: () => (
    <div className="w-[480px]">
      <Calendar isFullWidth aria-label="Visit date" today={today} defaultValue="2026-12-16" />
    </div>
  ),
};

/** Only 7–31 December, no Sundays. */
export const Limits: Story = {
  render: () => (
    <Calendar
      aria-label="Visit date"
      today={today}
      minValue="2026-12-07"
      maxValue="2026-12-31"
      isDateUnavailable={(date) => new Date(`${date}T00:00:00Z`).getUTCDay() === 0}
    />
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-(--space-2xl)">
      <Calendar aria-label="One date" today={today} defaultValue="2026-12-16" isDisabled />
      <Calendar range aria-label="Period" today={today} defaultValue={{ start: '2026-12-08', end: '2026-12-24' }} isDisabled />
    </div>
  ),
};

export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex w-fit flex-wrap gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)">
      <Calendar aria-label="One date" today={today} defaultValue="2026-12-16" />
      <Calendar range aria-label="Period" today={today} defaultValue={{ start: '2026-12-08', end: '2026-12-24' }} />
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarPanel } from './CalendarPanel';

const today = '2026-12-22';

const meta = {
  title: 'Components/CalendarPanel',
  component: CalendarPanel,
  parameters: { layout: 'padded' },
  args: { 'aria-label': 'Period', today, range: true, defaultValue: { start: '2026-11-23', end: '2026-12-22' } },
} satisfies Meta<typeof CalendarPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma default: ready-made ranges and two months. */
export const Playground: Story = {};

/** Figma `rangePresetList=false`. */
export const WithoutPresets: Story = { args: { rangePresetList: false } };

/** Figma `secondCalendar=false`. */
export const OneMonth: Story = { args: { secondCalendar: false } };

export const OwnPresets: Story = {
  args: {
    defaultValue: { start: '2026-10-01', end: '2026-12-31' },
    rangePresetList: [
      { label: 'Q3', start: '2026-07-01', end: '2026-09-30' },
      { label: 'Q4', start: '2026-10-01', end: '2026-12-31' },
    ],
  },
};

/** Ranges that go past the limits cannot be chosen. */
export const Limits: Story = { args: { minValue: '2026-11-01', maxValue: today } };

export const Dark: Story = {
  render: (args) => (
    <div data-theme="dark" className="w-fit bg-environment-surface-default">
      <CalendarPanel {...args} />
    </div>
  ),
};

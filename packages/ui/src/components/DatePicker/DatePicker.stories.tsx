import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Force, Matrix } from '../../docs/helpers';
import type { DateRange } from '../../lib/date';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { InputGroup } from '../InputGroup/InputGroup';
import { DatePicker } from './DatePicker';

const today = '2026-12-22';
const range = { start: '2026-11-23', end: '2026-12-22' };

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  args: { label: 'Visit date', description: 'Type the date or open the calendar', today, defaultValue: '2026-12-22' },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Range: Story = {
  render: () => (
    <div className="w-80">
      <DatePicker range label="Period" today={today} defaultValue={range} />
    </div>
  ),
};

export const RangeOpen: Story = {
  render: () => (
    <div className="h-120 w-80">
      <DatePicker range label="Period" today={today} defaultValue={range} isOpen />
    </div>
  ),
};

/** Figma `Date Picker`: state × variant, one date and a range. */
export const States: Story = {
  render: () => (
    <Matrix
      rows={['default', 'hover', 'focused', 'disabled', 'readonly', 'invalid', 'invalid-hover', 'invalid-focused'] as const}
      cols={['box', 'inline', 'range', 'empty'] as const}
      render={(row, col) => {
        const state = {
          isDisabled: row === 'disabled',
          isReadOnly: row === 'readonly',
          isInvalid: row.startsWith('invalid'),
          'aria-label': `${row} ${col}`,
          today,
        };
        return (
          <div className="w-60">
            <Force state={row.endsWith('hover') ? 'hover' : row.endsWith('focused') ? 'focused' : 'default'} target="[data-field-frame]">
              {col === 'range' ? (
                <DatePicker range {...state} defaultValue={range} />
              ) : (
                <DatePicker {...state} variant={col === 'inline' ? 'inline' : 'box'} defaultValue={col === 'empty' ? null : today} />
              )}
            </Force>
          </div>
        );
      }}
    />
  ),
};

/** null while a part is missing or after Clear. */
export const Empty: Story = {
  render: function EmptyStory() {
    const [date, setDate] = useState<string | null>(null);
    const [period, setPeriod] = useState<DateRange | null>(null);
    return (
      <div className="flex w-80 flex-col items-start gap-(--space-2xl)">
        <DatePicker label="Date" isRequired today={today} value={date} onChange={setDate} description={`Value: ${date ?? 'null'}`} />
        <DatePicker
          range
          label="Period"
          today={today}
          value={period}
          onChange={setPeriod}
          description={`Value: ${period ? `${period.start} … ${period.end}` : 'null'}`}
        />
        <Button
          size="sm"
          onPress={() => {
            setDate(null);
            setPeriod(null);
          }}
        >
          Clear
        </Button>
      </div>
    );
  },
};

export const LabelSide: Story = {
  render: () => (
    <div className="flex w-120 flex-col gap-(--space-md)">
      <DatePicker label="Start" labelPosition="side" today={today} defaultValue="2026-12-22" isRequired />
      <DatePicker label="Due" labelPosition="side" today={today} defaultValue="2026-12-10" isInvalid errorMessage="Due date is before the start" />
    </div>
  ),
};

export const InGroup: Story = {
  render: () => (
    <div className="w-120">
      <InputGroup aria-label="Visit">
        <Input variant="inline" aria-label="Title" defaultValue="Lawn care" />
        <DatePicker variant="inline" aria-label="Date" today={today} defaultValue="2026-12-22" />
      </InputGroup>
    </div>
  ),
};

/** Dates before today cannot be chosen; a typed one makes the field invalid. */
export const Limits: Story = {
  render: () => (
    <div className="w-80">
      <DatePicker label="Visit date" today={today} minValue={today} defaultValue="2026-12-23" errorMessage="Choose today or later" />
    </div>
  ),
};

export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex w-80 flex-col gap-(--space-2xl) bg-environment-surface-default p-(--space-2xl)">
      <DatePicker label="Date" today={today} defaultValue="2026-12-22" description="Helper text" />
      <DatePicker range label="Period" today={today} defaultValue={range} />
      <DatePicker label="Disabled" today={today} defaultValue="2026-12-22" isDisabled />
      <DatePicker label="Invalid" today={today} defaultValue="2026-12-22" isInvalid errorMessage="Choose another date" />
    </div>
  ),
};

import { useState } from 'react';
import type { DateValue } from '@internationalized/date';
import { I18nProvider } from 'react-aria-components';
import { fromRange, toDate, toLimits, toRange, toToday, type CalendarDateRange, type DateLimits, type DateRange, type DateSelection } from '../../lib/date';
import { CalendarBase } from './CalendarBase';

interface CalendarBaseOwnProps extends DateLimits {
  isDisabled?: boolean;
  isReadOnly?: boolean;
  /** Moves the focus to the chosen day (or today) when the calendar appears. */
  autoFocus?: boolean;
  /** Names the calendar for screen readers, together with the month shown. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
}

export type CalendarProps = CalendarBaseOwnProps &
  DateSelection & {
    /** The days fill the width of the container. Otherwise a day is 40 × 40 px. */
    isFullWidth?: boolean;
  };

/** String value (controlled or not) ↔ React Aria dates. Shared with CalendarPanel. */
export function useSelection({ range, value, defaultValue = null, onChange }: DateSelection) {
  const [inner, setInner] = useState<string | DateRange | null>(defaultValue);
  const current = value === undefined ? inner : value;
  const dates: DateValue | CalendarDateRange | null = range ? toRange(current as DateRange | null) : toDate(current as string | null);
  const select = (next: string | DateRange) => {
    if (value === undefined) setInner(next);
    (onChange as ((value: string | DateRange) => void) | undefined)?.(next);
  };
  return {
    value: dates as CalendarDateRange & null,
    select,
    onChange: (next: DateValue | { start: DateValue; end: DateValue }) => select('start' in next ? fromRange(next) : next.toString()),
  };
}

/**
 * One month to choose a date or, with `range`, a start and an end. Always six rows high.
 * For two months or ready-made ranges use CalendarPanel; for a form field use DatePicker.
 */
export function Calendar({ range, value, defaultValue, onChange, minValue, maxValue, isDateUnavailable, today, locale = 'en-US', ...props }: CalendarProps) {
  const selection = useSelection({ range, value, defaultValue, onChange } as DateSelection);
  const day = toToday(today);
  return (
    <I18nProvider locale={locale}>
      <CalendarBase
        {...props}
        {...toLimits({ minValue, maxValue, isDateUnavailable })}
        range={range}
        today={day}
        value={selection.value}
        onChange={selection.onChange}
        {...(!selection.value && { defaultFocusedValue: day })}
      />
    </I18nProvider>
  );
}

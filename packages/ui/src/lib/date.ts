import {
  DateFormatter,
  endOfMonth,
  getLocalTimeZone,
  parseDate,
  startOfMonth,
  startOfWeek,
  startOfYear,
  today as todayIn,
  type CalendarDate,
  type DateValue,
} from '@internationalized/date';

// Dates in the public API are ISO strings, as in TimeInput; React Aria works with CalendarDate.

/** First and last day, both included: { start: '2026-11-23', end: '2026-12-22' }. */
export interface DateRange {
  start: string;
  end: string;
}

/** A ready-made range in the list of CalendarPanel and DatePicker. */
export interface DateRangePreset extends DateRange {
  label: string;
}

/** Which dates can be chosen, and how dates are shown. The same props on Calendar, CalendarPanel and DatePicker. */
export interface DateLimits {
  /** First date that can be chosen, "2026-12-01". */
  minValue?: string;
  /** Last date that can be chosen. */
  maxValue?: string;
  /** Return true for a date that cannot be chosen, such as a day off. Gets "2026-12-25". */
  isDateUnavailable?: (date: string) => boolean;
  /** Today, "2026-12-22": the dot in the calendar and the ready-made ranges. Default: the date on the user's device. */
  today?: string;
  /** Language and date format. Default "en-US": MM/DD/YYYY, the week starts on Sunday. */
  locale?: string;
}

/** One date, or with `range` a start and an end. */
export type DateSelection<Empty = never> =
  | {
      /** Choose a start and an end date instead of one date. */
      range?: false;
      /** Controlled date, "2026-12-22"; null = empty. */
      value?: string | null;
      /** Date at first (uncontrolled). */
      defaultValue?: string | null;
      onChange?: (value: string | Empty) => void;
    }
  | {
      range: true;
      /** Controlled range, { start: "2026-11-23", end: "2026-12-22" }; null = empty. */
      value?: DateRange | null;
      /** Range at first (uncontrolled). */
      defaultValue?: DateRange | null;
      onChange?: (value: DateRange | Empty) => void;
    };

export interface CalendarDateRange {
  start: CalendarDate;
  end: CalendarDate;
}

/** A string that is not a date counts as empty. */
export function toDate(value: string | null | undefined): CalendarDate | null {
  if (!value) return null;
  try {
    return parseDate(value);
  } catch {
    return null;
  }
}

export function toRange(value: DateRange | null | undefined): CalendarDateRange | null {
  const start = toDate(value?.start);
  const end = toDate(value?.end);
  return start && end ? { start, end } : null;
}

export const fromRange = (range: { start: DateValue; end: DateValue }): DateRange => ({ start: range.start.toString(), end: range.end.toString() });

/** Strings → React Aria props. Keys without a value are left out, so they do not hide what DatePicker passes down. */
export function toLimits({ minValue, maxValue, isDateUnavailable }: DateLimits) {
  const min = toDate(minValue);
  const max = toDate(maxValue);
  return {
    ...(min && { minValue: min }),
    ...(max && { maxValue: max }),
    ...(isDateUnavailable && { isDateUnavailable: (date: DateValue) => isDateUnavailable(date.toString()) }),
  };
}

export const toToday = (today: string | undefined) => toDate(today) ?? todayIn(getLocalTimeZone());

/** The list of Figma CalendarPanel, counted from today. */
export function defaultPresets(today: CalendarDate, locale: string): DateRangePreset[] {
  const week = startOfWeek(today, locale);
  const month = startOfMonth(today);
  const year = startOfYear(today);
  const beforeMonth = month.subtract({ days: 1 });
  const preset = (label: string, start: CalendarDate, end: CalendarDate) => ({ label, ...fromRange({ start, end }) });
  return [
    preset('This Week', week, week.add({ days: 6 })),
    preset('Last Week', week.subtract({ weeks: 1 }), week.subtract({ days: 1 })),
    preset('This Month', month, endOfMonth(today)),
    preset('Last 30 Days', today.subtract({ days: 29 }), today),
    preset('Last Month', month.subtract({ months: 1 }), beforeMonth),
    preset('Last 3 Months', month.subtract({ months: 3 }), beforeMonth),
    preset('Last 6 Months', month.subtract({ months: 6 }), beforeMonth),
    preset('This Year', year, today),
    preset('Last Year', year.subtract({ years: 1 }), year.subtract({ days: 1 })),
  ];
}

/** "Nov 23 – Dec 22". */
export function formatRange({ start, end }: CalendarDateRange, locale: string) {
  const formatter = new DateFormatter(locale, { month: 'short', day: 'numeric', timeZone: 'UTC' });
  return `${formatter.format(start.toDate('UTC'))} – ${formatter.format(end.toDate('UTC'))}`;
}

import { useContext, useMemo, type ReactNode } from 'react';
import { endOfMonth, isSameDay, isSameMonth, startOfMonth, type CalendarDate, type DateValue } from '@internationalized/date';
import {
  Calendar as RACCalendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  CalendarStateContext,
  RangeCalendar as RACRangeCalendar,
  RangeCalendarStateContext,
  Select,
  SelectValue,
  type Key,
} from 'react-aria-components';
import { useDateFormatter } from 'react-aria';
import { cx } from '../../lib/cx';
import type { CalendarDateRange } from '../../lib/date';
import { SelectArrow } from '../../lib/select';
import { SHADOW_FOCUS } from '../../lib/styles';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { ListBox } from '../ListBox/ListBox';
import { PlainOption } from '../ListBox/PlainOption';
import { Popover } from '../Popover/Popover';

// Parts of Calendar, CalendarPanel and DatePicker. Not exported from the package.

/** Figma `chevron left` / `chevron right` (24 × 24). */
function Chevron({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function useCalendar() {
  const single = useContext(CalendarStateContext);
  const range = useContext(RangeCalendarStateContext);
  const state = (range ?? single)!;
  let selected: CalendarDateRange | null = null;
  if (range) selected = range.highlightedRange;
  else if (single?.value) selected = { start: single.value as CalendarDate, end: single.value as CalendarDate };
  return { state, selected };
}

// Class names are written out in full so Tailwind can find them. Keyboard focus looks like hover plus the ring.
const DAY = {
  plain:
    'text-interactive-subsidiary-transparent-text-default data-hovered:not-data-pressed:bg-interactive-subsidiary-transparent-bg-hover data-hovered:not-data-pressed:text-interactive-subsidiary-transparent-text-hover data-focus-visible:not-data-pressed:bg-interactive-subsidiary-transparent-bg-hover data-focus-visible:not-data-pressed:text-interactive-subsidiary-transparent-text-hover data-pressed:bg-interactive-subsidiary-transparent-bg-active data-pressed:text-interactive-subsidiary-transparent-text-active',
  inRange:
    'bg-interactive-subsidiary-transparent-bg-default text-interactive-subsidiary-transparent-text-default data-hovered:not-data-pressed:bg-interactive-subsidiary-transparent-bg-hover data-hovered:not-data-pressed:text-interactive-subsidiary-transparent-text-hover data-focus-visible:not-data-pressed:bg-interactive-subsidiary-transparent-bg-hover data-focus-visible:not-data-pressed:text-interactive-subsidiary-transparent-text-hover data-pressed:bg-interactive-subsidiary-transparent-bg-active data-pressed:text-interactive-subsidiary-transparent-text-active',
  solid:
    'bg-interactive-subsidiary-solid-bg-default text-interactive-subsidiary-solid-text-default data-hovered:not-data-pressed:bg-interactive-subsidiary-solid-bg-hover data-hovered:not-data-pressed:text-interactive-subsidiary-solid-text-hover data-focus-visible:not-data-pressed:bg-interactive-subsidiary-solid-bg-hover data-focus-visible:not-data-pressed:text-interactive-subsidiary-solid-text-hover data-pressed:bg-interactive-subsidiary-solid-bg-active data-pressed:text-interactive-subsidiary-solid-text-active',
};
const DAY_DISABLED = {
  plain: 'text-interactive-subsidiary-transparent-text-disabled',
  inRange: 'bg-interactive-subsidiary-transparent-bg-disabled text-interactive-subsidiary-transparent-text-disabled',
  solid: 'bg-interactive-subsidiary-solid-bg-disabled text-interactive-subsidiary-solid-text-disabled',
};

/** Internal (Figma `_dayButton`). The look of the range comes from the dates, so it also shows on disabled days. */
function Day({ date, month, today, isFullWidth }: { date: CalendarDate; month: CalendarDate; today: CalendarDate; isFullWidth?: boolean }) {
  const { state, selected } = useCalendar();
  const isOutside = !isSameMonth(date, month);
  const isStart = !isOutside && selected != null && isSameDay(date, selected.start);
  const isEnd = !isOutside && selected != null && isSameDay(date, selected.end);
  const isBetween = !isOutside && selected != null && date.compare(selected.start) > 0 && date.compare(selected.end) < 0;
  const kind = isStart || isEnd ? 'solid' : isBetween ? 'inRange' : 'plain';
  return (
    <CalendarCell
      date={date}
      className={({ isDisabled, isUnavailable }) => {
        const isOff = isDisabled || isUnavailable;
        return cx(
          'relative flex items-center justify-center font-ui text-label-md outline-none data-focus-visible:z-(--z-index-raised)',
          isFullWidth ? 'aspect-square w-full' : 'size-control-height-lg',
          isOutside ? 'text-content-subsidiary-text-faint' : isOff ? DAY_DISABLED[kind] : DAY[kind],
          isOff || state.isReadOnly ? 'cursor-default' : 'cursor-pointer',
          kind !== 'inRange' && cx((kind === 'plain' || isStart) && 'rounded-s-md', (kind === 'plain' || isEnd) && 'rounded-e-md'),
          SHADOW_FOCUS,
        );
      }}
    >
      {({ formattedDate, isDisabled }) => (
        <>
          {formattedDate}
          {!isOutside && isSameDay(date, today) && (
            // 4 px dot, 5 px from the bottom of a 40 px day (Figma `today`).
            <span
              aria-hidden
              className={cx(
                'absolute bottom-[12.5%] size-1 rounded-full bg-interactive-primary-transparent-icon-default ring-(length:--border-width-md)',
                isDisabled ? 'ring-interactive-neutral-solid-icon-disabled' : 'ring-interactive-neutral-solid-icon-default',
              )}
            />
          )}
        </>
      )}
    </CalendarCell>
  );
}

/** Internal: month or year button with its menu (Figma `_menuMonthSelect`, `_menuYearSelect`). */
function HeaderSelect({
  label,
  value,
  options,
  onChange,
  isDisabled,
}: {
  label: string;
  value: number;
  options: { id: number; name: string; isDisabled?: boolean }[];
  onChange: (value: number) => void;
  isDisabled?: boolean;
}) {
  return (
    <Select aria-label={label} value={value} onChange={(key: Key | null) => key != null && onChange(Number(key))} isDisabled={isDisabled}>
      {({ isOpen }) => (
        <>
          <Button size="sm" endIcon={<SelectArrow isOpen={isOpen} />}>
            <SelectValue>{options.find((o) => o.id === value)?.name}</SelectValue>
          </Button>
          <Popover placement="bottom start">
            <ListBox>
              {options.map((o) => (
                <PlainOption key={o.id} id={o.id} textValue={o.name} isDisabled={o.isDisabled}>
                  {o.name}
                </PlainOption>
              ))}
            </ListBox>
          </Popover>
        </>
      )}
    </Select>
  );
}

const YEARS_AROUND = 10;

function Header({ month, offset, months, minValue, maxValue }: { month: CalendarDate; offset: number; months: number; minValue?: CalendarDate; maxValue?: CalendarDate }) {
  const { state } = useCalendar();
  const monthName = useDateFormatter({ month: 'long', timeZone: 'UTC' });
  const isOut = (date: CalendarDate) =>
    (minValue != null && endOfMonth(date).compare(minValue) < 0) || (maxValue != null && startOfMonth(date).compare(maxValue) > 0);

  /** Brings a month into this grid; the other grid follows. React Aria only scrolls to the focused date, so aim at the far edge. */
  const show = (next: CalendarDate) => {
    const first = next.subtract({ months: offset });
    const current = state.visibleRange.start;
    const delta = (first.year - current.year) * 12 + first.month - current.month;
    if (delta === 1) state.focusNextPage();
    else if (delta === -1) state.focusPreviousPage();
    else if (delta !== 0) state.setFocusedDate((delta > 0 ? first : first.add({ months: months - 1 })).set({ day: state.focusedDate.day }));
  };

  const firstYear = Math.max(month.year - YEARS_AROUND, minValue?.year ?? -Infinity);
  const lastYear = Math.min(month.year + YEARS_AROUND, maxValue?.year ?? Infinity);
  // The year shown stays in the list even when it is outside the limits.
  const years = Array.from({ length: Math.max(0, lastYear - firstYear + 1) }, (_, i) => firstYear + i);
  if (!years.includes(month.year)) years.push(month.year);

  return (
    <div
      className="flex items-center justify-between border-b border-environment-border-default px-(--space-md) py-(--space-lg)"
      // Opening a menu moves the focus out of the calendar, which would drop a range with only its start chosen.
      onBlur={(e) => {
        if ('anchorDate' in state && state.anchorDate) e.stopPropagation();
      }}
    >
      <IconButton slot="previous" variant="default-subtle" size="sm" aria-label="Previous month" icon={<Chevron d="M12.5 7.5L8 12L12.5 16.5" />} />
      <div className="flex items-center gap-(--space-xs)">
        <HeaderSelect
          label="Month"
          value={month.month}
          options={Array.from({ length: 12 }, (_, i) => {
            const date = month.set({ month: i + 1 });
            return { id: i + 1, name: monthName.format(date.toDate('UTC')), isDisabled: isOut(date) };
          })}
          onChange={(m) => show(month.set({ month: m }))}
          isDisabled={state.isDisabled}
        />
        <HeaderSelect
          label="Year"
          value={month.year}
          options={years.map((year) => ({ id: year, name: String(year) }))}
          onChange={(year) => show(month.set({ year }))}
          isDisabled={state.isDisabled}
        />
      </div>
      <IconButton slot="next" variant="default-subtle" size="sm" aria-label="Next month" icon={<Chevron d="M11.5 7.5L16 12L11.5 16.5" />} />
    </div>
  );
}

function Month({ offset, months, today, isFullWidth, minValue, maxValue }: { offset: number; months: number; today: CalendarDate; isFullWidth?: boolean; minValue?: CalendarDate; maxValue?: CalendarDate }) {
  const { state } = useCalendar();
  const month = state.visibleRange.start.add({ months: offset });
  return (
    <div className={cx('p-(--space-md)', isFullWidth && 'w-full', offset < months - 1 && 'border-e border-environment-border-default')}>
      <Header month={month} offset={offset} months={months} minValue={minValue} maxValue={maxValue} />
      <div className="px-(--space-md) py-(--space-lg)">
        <CalendarGrid offset={{ months: offset }} weekdayStyle="short" className={cx('border-collapse', isFullWidth && 'w-full table-fixed')}>
          <CalendarGridHeader>
            {(day) => (
              <CalendarHeaderCell className="h-control-height-2xs p-0 text-center font-ui text-body-sm font-normal text-content-subsidiary-text-muted">
                {day}
              </CalendarHeaderCell>
            )}
          </CalendarGridHeader>
          <CalendarGridBody className="[&_td]:p-0 [&_td]:pt-(--space-2xs)">
            {(date) => <Day date={date} month={month} today={today} isFullWidth={isFullWidth} />}
          </CalendarGridBody>
        </CalendarGrid>
      </div>
    </div>
  );
}

export interface CalendarBaseProps {
  range?: boolean;
  months?: number;
  today: CalendarDate;
  isFullWidth?: boolean;
  /** Leave out inside DatePicker: React Aria passes the value down. */
  value?: CalendarDate | CalendarDateRange | null;
  onChange?: (value: DateValue | { start: DateValue; end: DateValue }) => void;
  minValue?: CalendarDate;
  maxValue?: CalendarDate;
  isDateUnavailable?: (date: DateValue) => boolean;
  defaultFocusedValue?: CalendarDate;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  autoFocus?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
  children?: ReactNode;
}

/** One or more months in one React Aria calendar: the arrows of every month turn them all, one month at a time. */
export function CalendarBase({ range, months = 1, today, isFullWidth, value, onChange, className, ...props }: CalendarBaseProps) {
  const visibleDuration = useMemo(() => ({ months }), [months]);
  const shared = {
    ...props,
    ...(value !== undefined && { value }),
    ...(onChange && { onChange }),
    visibleDuration,
    pageBehavior: 'single' as const,
    // Always six rows, so the height does not jump.
    weeksInMonth: 6,
    className: cx('flex', isFullWidth ? 'w-full' : 'w-fit', className),
    children: Array.from({ length: months }, (_, offset) => (
      <Month key={offset} offset={offset} months={months} today={today} isFullWidth={isFullWidth} minValue={props.minValue} maxValue={props.maxValue} />
    )),
  };
  // A click or Tab away from a half-chosen range drops it instead of ending it at a random day.
  return range ? <RACRangeCalendar {...(shared as object)} commitBehavior="reset" /> : <RACCalendar {...(shared as object)} />;
}

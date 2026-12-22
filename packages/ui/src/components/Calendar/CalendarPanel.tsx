import { useState } from 'react';
import { Button, I18nProvider, Toolbar } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { defaultPresets, formatRange, toLimits, toRange, toToday, type DateLimits, type DateRange, type DateRangePreset, type DateSelection } from '../../lib/date';
import { SHADOW_FOCUS } from '../../lib/styles';
import { BG_UNSELECTED } from '../ListBox/ListBoxItem';
import { useSelection } from './Calendar';
import { CalendarBase, type CalendarBaseProps } from './CalendarBase';

export interface CalendarPanelOptions {
  /** Two months side by side. Default: on for a range, off for one date. */
  secondCalendar?: boolean;
  /**
   * Ready-made ranges on the left, only with `range`. Default: on, with This Week, Last Month and so on, counted from
   * today. false hides the list, an array replaces it.
   */
  rangePresetList?: boolean | DateRangePreset[];
}

export type CalendarPanelProps = DateLimits &
  DateSelection &
  CalendarPanelOptions & {
    isDisabled?: boolean;
    isReadOnly?: boolean;
    /** Moves the focus to the chosen day (or today) when the panel appears. */
    autoFocus?: boolean;
    /** Names the calendar for screen readers, together with the months shown. */
    'aria-label'?: string;
    'aria-labelledby'?: string;
    className?: string;
  };

/** Rows look like Figma `MenuItem`. One Tab stop: arrow keys move between the rows. */
function Presets({
  presets,
  onSelect,
  locale,
  isDisabled,
  minValue,
  maxValue,
}: { presets: DateRangePreset[]; onSelect: (range: DateRange) => void; locale: string } & Pick<CalendarBaseProps, 'isDisabled' | 'minValue' | 'maxValue'>) {
  return (
    <Toolbar
      orientation="vertical"
      aria-label="Ready-made ranges"
      className="grid shrink-0 auto-rows-min grid-cols-[auto_auto] gap-x-(--space-xl) border-e border-environment-border-default p-(--space-md)"
    >
      {presets.map((preset) => {
        const dates = toRange(preset);
        if (!dates) return null;
        const isOut = (minValue && dates.start.compare(minValue) < 0) || (maxValue && dates.end.compare(maxValue) > 0);
        const isOff = Boolean(isDisabled || isOut);
        return (
          <Button
            key={preset.label}
            isDisabled={isOff}
            onPress={() => onSelect({ start: preset.start, end: preset.end })}
            className={cx(
              'col-span-2 grid h-control-height-md grid-cols-subgrid items-center rounded-(--list-item-radius) px-(--list-item-padding-x) text-start whitespace-nowrap outline-none',
              isOff ? 'cursor-default' : cx('cursor-pointer', BG_UNSELECTED),
              SHADOW_FOCUS,
            )}
          >
            <span className={cx('font-ui text-label-md', isOff ? 'text-interactive-neutral-transparent-text-disabled' : 'text-interactive-neutral-transparent-text-default')}>
              {preset.label}
            </span>
            <span className={cx('font-ui text-body-sm font-normal', isOff ? 'text-interactive-neutral-transparent-text-disabled' : 'text-content-neutral-text-muted')}>
              {formatRange(dates, locale)}
            </span>
          </Button>
        );
      })}
    </Toolbar>
  );
}

/** Internal: the panel in React Aria dates. DatePicker leaves out value and onChange; React Aria passes them down. */
export function PanelBase({
  secondCalendar,
  rangePresetList = true,
  onPreset,
  locale,
  calendarKey,
  className,
  ...calendar
}: CalendarBaseProps & CalendarPanelOptions & { onPreset: (range: DateRange) => void; locale: string; calendarKey?: number }) {
  const { range, today, isDisabled, isReadOnly, minValue, maxValue } = calendar;
  const presets = !range || !rangePresetList ? [] : rangePresetList === true ? defaultPresets(today, locale) : rangePresetList;
  return (
    <div className={cx('flex w-fit', className)}>
      {presets.length > 0 && (
        <Presets presets={presets} onSelect={onPreset} locale={locale} isDisabled={isDisabled || isReadOnly} minValue={minValue} maxValue={maxValue} />
      )}
      <CalendarBase key={calendarKey} {...calendar} months={(secondCalendar ?? range) ? 2 : 1} />
    </div>
  );
}

/**
 * One or two months with ready-made ranges: the content of DatePicker's popover, also for choosing a period on a page.
 * It has no background or shadow of its own.
 */
export function CalendarPanel({ range, value, defaultValue, onChange, minValue, maxValue, isDateUnavailable, today, locale = 'en-US', autoFocus, ...props }: CalendarPanelProps) {
  const selection = useSelection({ range, value, defaultValue, onChange } as DateSelection);
  // A preset can be far from the months shown: a new calendar opens at its start.
  const [presetCount, setPresetCount] = useState(0);
  const day = toToday(today);
  return (
    <I18nProvider locale={locale}>
      <PanelBase
        {...props}
        {...toLimits({ minValue, maxValue, isDateUnavailable })}
        range={range}
        today={day}
        locale={locale}
        value={selection.value}
        onChange={selection.onChange}
        autoFocus={autoFocus && presetCount === 0}
        {...(!selection.value && { defaultFocusedValue: day })}
        calendarKey={presetCount}
        onPreset={(next) => {
          selection.select(next);
          setPresetCount((n) => n + 1);
        }}
      />
    </I18nProvider>
  );
}

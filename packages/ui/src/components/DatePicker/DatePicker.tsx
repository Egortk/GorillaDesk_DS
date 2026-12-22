import { useContext, useState, type ReactNode } from 'react';
import type { DateValue } from '@internationalized/date';
import {
  Button,
  DateFieldStateContext,
  DateInput,
  DatePicker as RACDatePicker,
  DateRangePicker as RACDateRangePicker,
  DateRangePickerStateContext,
  DateSegment,
  Dialog,
  Group,
  I18nProvider,
  type DateInputProps,
} from 'react-aria-components';
import { cx } from '../../lib/cx';
import { fromRange, toDate, toLimits, toRange, toToday, type DateLimits, type DateRange, type DateSelection } from '../../lib/date';
import { FieldBoundary, useFieldProps } from '../../lib/field';
import { FIELD_FOCUS_RING, FIELD_FRAME, FIELD_ICON, FIELD_ICON_OPEN, FIELD_OPEN, FIELD_ROOT, FIELD_TEXT, fieldShape, type FieldMode } from '../../lib/input';
import { ICON_SLOT, SHADOW_FOCUS } from '../../lib/styles';
import { PanelBase, type CalendarPanelOptions } from '../Calendar/CalendarPanel';
import type { CalendarBaseProps } from '../Calendar/CalendarBase';
import { LabelledField } from '../Field/FieldShell';
import type { LabelledFieldProps } from '../Field/labelProps';
import type { InputVariant } from '../Input/Input';
import { Popover } from '../Popover/Popover';

interface DatePickerOwnProps extends DateLimits, CalendarPanelOptions {
  /** box = standalone field; inline = table cell or input-group item (no radius, no resting shadow). */
  variant?: InputVariant;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  /** Makes the date required and shows the marker after the label. */
  isRequired?: boolean;
  autoFocus?: boolean;
  /** Controls the calendar popover. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Names the field for screen readers. Default "Date" or "Date range" (`label` or a Field label replaces it). */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  className?: string;
}

export type DatePickerProps = LabelledFieldProps & DatePickerOwnProps & DateSelection<null>;

// Figma `calendar date` icon (24 × 24).
const CALENDAR_ICON =
  'M11.6504 0 C12.0094 0 12.3008 0.291406 12.3008 0.650391 L12.3008 1.62305 C13.0474 1.72365 13.6771 1.91254 14.2334 2.28418 C14.7411 2.62343 15.1774 3.05967 15.5166 3.56738 C15.9368 4.19636 16.1234 4.91923 16.2129 5.79883 C16.3012 6.66762 16.3008 7.75972 16.3008 9.15039 C16.3008 10.5411 16.3012 11.6332 16.2129 12.502 C16.1234 13.3815 15.9368 14.1044 15.5166 14.7334 C15.1774 15.2411 14.7411 15.6774 14.2334 16.0166 C13.6044 16.4368 12.8816 16.6234 12.002 16.7129 C11.1331 16.8012 10.0411 16.8008 8.65039 16.8008 L7.65039 16.8008 C6.25967 16.8008 5.16764 16.8012 4.29883 16.7129 C3.41922 16.6234 2.69637 16.4368 2.06738 16.0166 C1.55968 15.6774 1.12343 15.2411 0.78418 14.7334 C0.363983 14.1044 0.177379 13.3815 0.0878906 12.502 C-0.000456297 11.6332 -2.6775e-08 10.5411 0 9.15039 C0 7.75972 -0.000446569 6.66762 0.0878906 5.79883 C0.17737 4.91923 0.364003 4.19636 0.78418 3.56738 C1.12342 3.05967 1.55967 2.62343 2.06738 2.28418 C2.62368 1.91254 3.25336 1.72365 4 1.62305 L4 0.650391 C4 0.291406 4.29141 0 4.65039 0 C5.00938 0 5.30078 0.291406 5.30078 0.650391 L5.30078 1.52637 C5.97209 1.5024 6.74836 1.5 7.65039 1.5 L8.65039 1.5 C9.55242 1.5 10.3287 1.5024 11 1.52637 L11 0.650391 C11 0.291406 11.2914 0 11.6504 0 Z M1.32715 6.80078 C1.30346 7.43974 1.30078 8.2056 1.30078 9.15039 C1.30078 10.5683 1.30072 11.5833 1.38086 12.3711 C1.45991 13.1478 1.61147 13.6319 1.86523 14.0117 C2.10956 14.3773 2.42349 14.6912 2.78906 14.9355 C3.16885 15.1893 3.65294 15.3409 4.42969 15.4199 C5.2175 15.5001 6.23241 15.5 7.65039 15.5 L8.65039 15.5 C10.0684 15.5 11.0833 15.5001 11.8711 15.4199 C12.6478 15.3409 13.1319 15.1893 13.5117 14.9355 C13.8773 14.6912 14.1912 14.3773 14.4355 14.0117 C14.6893 13.6319 14.8409 13.1478 14.9199 12.3711 C15.0001 11.5833 15 10.5683 15 9.15039 C15 8.2056 14.9973 7.43974 14.9736 6.80078 L1.32715 6.80078 Z M11.6504 10.5 C12.5617 10.5 13.3008 11.2391 13.3008 12.1504 C13.3007 13.0616 12.5616 13.8008 11.6504 13.8008 C10.7392 13.8008 10.0001 13.0616 10 12.1504 C10 11.2391 10.7391 10.5 11.6504 10.5 Z M11.6504 11.8008 C11.4571 11.8008 11.3008 11.9571 11.3008 12.1504 C11.3008 12.3436 11.4571 12.5 11.6504 12.5 C11.8436 12.5 11.9999 12.3436 12 12.1504 C12 11.9571 11.8437 11.8008 11.6504 11.8008 Z M7.65039 2.80078 C6.70556 2.80078 5.93975 2.80248 5.30078 2.82617 L5.30078 3.65039 C5.30071 4.00932 5.00934 4.30078 4.65039 4.30078 C4.29145 4.30078 4.00007 4.00932 4 3.65039 L4 2.9375 C3.46481 3.02487 3.0934 3.16188 2.78906 3.36523 C2.42348 3.60956 2.10956 3.92348 1.86523 4.28906 C1.66192 4.59338 1.52584 4.96487 1.43848 5.5 L14.8623 5.5 C14.7749 4.96487 14.6389 4.59338 14.4355 4.28906 C14.1912 3.92348 13.8773 3.60956 13.5117 3.36523 C13.2074 3.16188 12.836 3.02487 12.3008 2.9375 L12.3008 3.65039 C12.3007 4.00932 12.0093 4.30078 11.6504 4.30078 C11.2914 4.30078 11.0001 4.00932 11 3.65039 L11 2.82617 C10.361 2.80248 9.59523 2.80078 8.65039 2.80078 L7.65039 2.80078 Z';

/** One date as month / day / year, each part typed or changed with the arrow keys. */
function Segments({ slot, mode }: { slot?: DateInputProps['slot']; mode: FieldMode }) {
  return (
    <DateInput slot={slot} className="flex shrink-0 items-center">
      {(segment) => <Segment segment={segment} mode={mode} />}
    </DateInput>
  );
}

function Segment({ segment, mode }: { segment: Parameters<DateInputProps['children']>[0]; mode: FieldMode }) {
  const state = useContext(DateFieldStateContext);
  const isEmpty = state?.segments.every((s) => s.type === 'literal' || s.isPlaceholder);
  return (
    <DateSegment
      segment={segment}
      className={({ isPlaceholder }) =>
        cx(
          'rounded-xs caret-transparent outline-none data-focused:bg-interactive-primary-transparent-bg-selected',
          // React Aria's placeholder is "mm"; Figma shows MM/DD/YYYY.
          isPlaceholder && 'uppercase',
          isPlaceholder || (segment.type === 'literal' && isEmpty) ? 'text-input-text-placeholder' : FIELD_TEXT[mode],
        )
      }
    />
  );
}

/** A preset fills both dates and closes the popover, like a choice in the calendar. */
function PickerPanel(props: Omit<Parameters<typeof PanelBase>[0], 'onPreset'>) {
  const state = useContext(DateRangePickerStateContext);
  return <PanelBase {...props} onPreset={(range: DateRange) => state?.setDateRange(toRange(range)!)} />;
}

function DatePickerControl(datePickerProps: DatePickerOwnProps & DateSelection<null>) {
  const {
    range,
    value,
    onChange,
    minValue,
    maxValue,
    isDateUnavailable,
    today,
    locale = 'en-US',
    secondCalendar,
    rangePresetList,
    variant = 'box',
    isDisabled,
    isReadOnly,
    isInvalid,
    isRequired,
    autoFocus,
    isOpen: isOpenProp,
    onOpenChange,
    className,
    'aria-label': ariaLabel = datePickerProps.range ? 'Date range' : 'Date',
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
  } = useFieldProps(datePickerProps, ['isDisabled', 'isInvalid', 'isReadOnly', 'isRequired']);
  const [innerOpen, setInnerOpen] = useState(false);
  const isOpen = isOpenProp ?? innerOpen;
  const day = toToday(today);
  const limits = toLimits({ minValue, maxValue, isDateUnavailable });

  const shared = {
    ...limits,
    // Where the calendar opens and the arrow keys start while the field is empty.
    placeholderValue: day,
    shouldForceLeadingZeros: true,
    isDisabled,
    isReadOnly,
    isInvalid,
    isRequired,
    autoFocus,
    isOpen,
    onOpenChange: (open: boolean) => {
      setInnerOpen(open);
      onOpenChange?.(open);
    },
    'aria-label': ariaLabelledby && !datePickerProps['aria-label'] ? undefined : ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    className: 'flex w-full min-w-0',
  };

  const children = ({ isInvalid: showInvalid }: { isInvalid: boolean }): ReactNode => {
    const mode: FieldMode = isDisabled ? 'disabled' : isReadOnly ? 'readonly' : showInvalid ? 'invalid' : 'normal';
    const open = isOpen && (mode === 'normal' || mode === 'invalid') ? mode : null;
    return (
      <>
        <Group
          data-field-frame
          isDisabled={isDisabled}
          className={cx(FIELD_ROOT, 'font-ui text-body-md font-normal', open ? FIELD_OPEN[open] : cx(FIELD_FRAME[mode], FIELD_FOCUS_RING[mode], fieldShape(variant, mode)), open && variant === 'box' && 'rounded-md')}
        >
          <span className="flex min-w-0 flex-1 items-center px-(--input-padding-x)">
            <span className="flex min-w-0 flex-1 items-center gap-(--space-xs) overflow-hidden px-(--input-label-inset) whitespace-nowrap">
              {range ? (
                <>
                  <Segments slot="start" mode={mode} />
                  <span aria-hidden className="text-input-text-placeholder">–</span>
                  <Segments slot="end" mode={mode} />
                </>
              ) : (
                <Segments mode={mode} />
              )}
            </span>
            <Button className={cx(ICON_SLOT, 'rounded-sm outline-none', isDisabled || isReadOnly ? 'cursor-default' : 'cursor-pointer', open ? FIELD_ICON_OPEN[open] : FIELD_ICON[mode], SHADOW_FOCUS)}>
              <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
                <path transform="translate(3.85 3.35)" d={CALENDAR_ICON} />
              </svg>
            </Button>
          </span>
        </Group>
        {/* As wide as the calendar, not as the field; a narrow screen scrolls it. */}
        <Popover className="w-max max-w-full min-w-0!">
          <Dialog className="outline-none">
            <PickerPanel {...(limits as Pick<CalendarBaseProps, 'minValue' | 'maxValue'>)} range={range} today={day} locale={locale} secondCalendar={secondCalendar} rangePresetList={rangePresetList} />
          </Dialog>
        </Popover>
      </>
    );
  };

  const emit = onChange as ((value: string | DateRange | null) => void) | undefined;
  return (
    <FieldBoundary>
      <I18nProvider locale={locale}>
        {/* React Aria adds a hidden input next to the picker: one wrapper keeps the field a single item of a group. */}
        <div data-open={isOpen || undefined} className={cx('flex w-full', className)}>
          {range ? (
            <RACDateRangePicker
              {...shared}
              value={toRange(value as DateRange | null)}
              onChange={(next: { start: DateValue; end: DateValue } | null) => emit?.(next && fromRange(next))}
            >
              {children}
            </RACDateRangePicker>
          ) : (
            <RACDatePicker
              {...shared}
              value={toDate(value as string | null)}
              onChange={(next: DateValue | null) => emit?.(next && next.toString())}
            >
              {children}
            </RACDatePicker>
          )}
        </div>
      </I18nProvider>
    </FieldBoundary>
  );
}

/** The checks React Aria makes itself. Known here as well, so the label row can show errorMessage. */
function isOutOfLimits(value: string | DateRange | null, limits: DateLimits) {
  const { minValue, maxValue, isDateUnavailable } = toLimits(limits);
  const range = value !== null && typeof value === 'object' ? toRange(value) : null;
  const date = typeof value === 'string' ? toDate(value) : null;
  const dates = range ? [range.start, range.end] : date ? [date] : [];
  // While a year is being typed it goes through 2, 20, 202: not an error yet.
  if (dates.some((d) => d.year < 1000)) return false;
  return (
    (range !== null && range.end.compare(range.start) < 0) ||
    dates.some((d) => (minValue && d.compare(minValue) < 0) || (maxValue && d.compare(maxValue) > 0) || isDateUnavailable?.(d))
  );
}

/**
 * Field for a date or, with `range`, a start and an end date: typed in, or chosen in the calendar popover.
 * A typed date outside the limits, or an end before the start, makes the field invalid and shows `errorMessage`.
 */
export function DatePicker(props: DatePickerProps) {
  const [inner, setInner] = useState<string | DateRange | null>(props.defaultValue ?? null);
  const value = props.value === undefined ? inner : props.value;
  const onChange = (next: string | DateRange | null) => {
    setInner(next);
    (props.onChange as ((value: string | DateRange | null) => void) | undefined)?.(next);
  };
  const controlled = { ...props, value, onChange, ...(isOutOfLimits(value, props) && { isInvalid: true }) } as DatePickerProps;
  return <LabelledField props={controlled} control={DatePickerControl} />;
}

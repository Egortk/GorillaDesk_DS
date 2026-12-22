import { useState } from 'react';
import { Button, ListBoxItem, Select, SelectValue, type Key } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { FieldBoundary, useFieldProps } from '../../lib/field';
import { SELECT_FRAME, SELECT_FRAME_OPEN, SELECT_FOCUS_RING, SELECT_ICON, SELECT_ICON_OPEN, SELECT_VALUE_TEXT, SelectArrow, type SelectMode } from '../../lib/select';
import { ICON_SLOT } from '../../lib/styles';
import { LabelledField } from '../Field/FieldShell';
import type { LabelledFieldProps } from '../Field/labelProps';
import { GROUP_ITEM_LAYERS } from '../InputGroup/InputGroup';
import { ListBox } from '../ListBox/ListBox';
import { BG_SELECTED, BG_UNSELECTED } from '../ListBox/ListBoxItem';
import { Popover } from '../Popover/Popover';
import { SegmentedControl, SegmentedControlItem } from '../SegmentedControl/SegmentedControl';

export interface TimeInputProps extends LabelledFieldProps {
  /** Controlled time as a 24-hour string, "14:30" for 02:30 PM; null = empty. */
  value?: string | null;
  /** Time at first (uncontrolled), e.g. "09:00". */
  defaultValue?: string | null;
  /** Called with the new time, always "HH:mm". While no hour is picked the value stays null and this is not called. */
  onChange?: (value: string) => void;
  /** Step of the minutes menu. Default 5. A value between the steps is added to the menu. */
  minuteStep?: number;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  /** Makes the time required and shows the marker after the label. */
  isRequired?: boolean;
  /** Names the group for screen readers. Default "Time" (`label` or a Field label replaces it). */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  className?: string;
}

type Period = 'am' | 'pm';
interface Parts {
  /** 1–12; null while the field is empty. */
  hour: number | null;
  minute: number;
  period: Period;
}

const EMPTY: Parts = { hour: null, minute: 0, period: 'am' };
const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const pad = (n: number) => String(n).padStart(2, '0');

/** "14:30" (seconds are ignored) → 2, 30, pm. Anything that is not a time of day is an empty field. */
function parseTime(value: string | null | undefined): Parts | null {
  const match = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(value ?? '');
  if (!match) return null;
  const hours = Number(match[1]);
  const minute = Number(match[2]);
  if (hours > 23 || minute > 59) return null;
  return { hour: hours % 12 || 12, minute, period: hours < 12 ? 'am' : 'pm' };
}

function formatTime(hour: number, minute: number, period: Period) {
  return `${pad((hour % 12) + (period === 'pm' ? 12 : 0))}:${pad(minute)}`;
}

function minuteOptions(step: number, current: number) {
  const safeStep = Math.max(1, Math.floor(step) || 1);
  const options = Array.from({ length: Math.ceil(60 / safeStep) }, (_, i) => i * safeStep);
  return options.includes(current) ? options : [...options, current].sort((a, b) => a - b);
}

/** Internal (Figma `_timeSelect` with `_menuHours` / `_menuMinutes`): two digits, the unit and a menu of numbers. */
function TimeSelect({
  label,
  unit,
  options,
  value,
  onChange,
  mode,
  isRequired,
  className,
}: {
  label: string;
  unit: string;
  options: number[];
  value: number | null;
  onChange: (value: number) => void;
  mode: SelectMode;
  isRequired?: boolean;
  className?: string;
}) {
  const isReadOnly = mode === 'readonly';
  return (
    <Select
      // An empty hour looks like 00; only the name tells it apart.
      aria-label={value === null ? `${label}, not selected` : label}
      value={value}
      onChange={(key: Key | null) => {
        if (key != null && !isReadOnly) onChange(Number(key));
      }}
      isDisabled={mode === 'disabled'}
      isInvalid={mode === 'invalid'}
      isRequired={isRequired}
      {...(isReadOnly && { isOpen: false, onOpenChange: () => {} })}
      className="shrink-0"
    >
      {({ isOpen }) => {
        const open = isOpen && (mode === 'normal' || mode === 'invalid') ? mode : null;
        return (
          <>
            <Button
              className={cx(
                'group relative flex h-control-height-md items-center gap-(--space-2xs) ps-(--space-md) pe-(--input-label-inset) font-ui text-body-md font-normal whitespace-nowrap outline-none inset-ring-(length:--border-width-md)',
                mode === 'disabled' ? 'cursor-default' : 'cursor-pointer',
                open ? SELECT_FRAME_OPEN[open] : cx(SELECT_FRAME[mode], SELECT_FOCUS_RING[mode]),
                className,
              )}
            >
              {/* The unit is part of the value, so the accessible name contains the visible text: "09 h Hours". */}
              <SelectValue className={cx('flex items-center gap-(--space-2xs) tabular-nums', SELECT_VALUE_TEXT[mode])}>
                <span>{pad(value ?? 0)}</span>
                <span className={mode === 'disabled' ? 'text-input-text-disabled' : 'text-input-text-placeholder'}>{unit}</span>
              </SelectValue>
              <span aria-hidden className={cx(ICON_SLOT, open ? SELECT_ICON_OPEN[open] : SELECT_ICON[mode])}>
                <SelectArrow isOpen={open !== null} />
              </span>
            </Button>
            <Popover placement="bottom start">
              <ListBox>
                {options.map((n) => (
                  // As in Figma, the chosen number is marked by its background only: a check does not fit this width.
                  <ListBoxItem
                    key={n}
                    id={n}
                    textValue={pad(n)}
                    className={({ isSelected }) =>
                      cx(
                        'flex h-control-height-md shrink-0 cursor-default items-center rounded-(--list-item-radius) px-(--list-item-padding-x) font-ui text-label-md text-interactive-neutral-transparent-text-default tabular-nums outline-none',
                        isSelected ? BG_SELECTED : BG_UNSELECTED,
                      )
                    }
                  >
                    {pad(n)}
                  </ListBoxItem>
                ))}
              </ListBox>
            </Popover>
          </>
        );
      }}
    </Select>
  );
}

function TimeInputControl(timeProps: Omit<TimeInputProps, keyof LabelledFieldProps>) {
  const {
    value,
    defaultValue = null,
    onChange,
    minuteStep = 5,
    isDisabled,
    isReadOnly,
    isInvalid,
    isRequired,
    className,
    'aria-label': ariaLabel = 'Time',
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
  } = useFieldProps(timeProps, ['isDisabled', 'isInvalid', 'isReadOnly', 'isRequired']);
  const [innerValue, setInnerValue] = useState(defaultValue);
  // Minutes and AM / PM picked before the hour: there is no time to report yet.
  const [draft, setDraft] = useState(EMPTY);
  const parts = parseTime(value === undefined ? innerValue : value) ?? draft;
  const mode: SelectMode = isDisabled ? 'disabled' : isReadOnly ? 'readonly' : isInvalid ? 'invalid' : 'normal';
  const isStatic = mode === 'disabled' || mode === 'readonly';

  const update = (change: Partial<Parts>) => {
    const next = { ...parts, ...change };
    if (next.hour === null) {
      setDraft(next);
      return;
    }
    const time = formatTime(next.hour, next.minute, next.period);
    setDraft(EMPTY);
    if (value === undefined) setInnerValue(time);
    onChange?.(time);
  };

  return (
    <FieldBoundary>
      <div
        role="group"
        aria-label={ariaLabelledby ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-describedby={ariaDescribedby}
        // InputGroup's joining rules, but the parts keep their own width instead of sharing the row.
        className={cx(
          'isolate flex w-fit rounded-md [&>:not(template)~:not(template)]:ms-(--space-overlap-md)',
          GROUP_ITEM_LAYERS,
          !isStatic && 'shadow-interactive-default',
          className,
        )}
      >
        <TimeSelect
          label="Hours"
          unit="h"
          options={HOURS}
          value={parts.hour}
          onChange={(hour) => update({ hour })}
          mode={mode}
          isRequired={isRequired}
          className="rounded-s-md"
        />
        <TimeSelect label="Minutes" unit="m" options={minuteOptions(minuteStep, parts.minute)} value={parts.minute} onChange={(minute) => update({ minute })} mode={mode} />
        {/* Inside the group: no shadow of its own, only the outer corners, tighter labels. */}
        <SegmentedControl
          aria-label="AM or PM"
          value={parts.period}
          onChange={(period) => update({ period: period as Period })}
          // SegmentedControl has no read-only state; Figma shows it disabled.
          isDisabled={isStatic}
          className="shrink-0 rounded-s-none! rounded-e-md! shadow-none! [&_[data-segment-label]]:px-(--space-2xs)!"
        >
          <SegmentedControlItem value="am">AM</SegmentedControlItem>
          <SegmentedControlItem value="pm">PM</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </FieldBoundary>
  );
}

/** Time of day in 12-hour format: hours, minutes and AM / PM joined in one field. */
export function TimeInput(props: TimeInputProps) {
  return <LabelledField props={props} control={TimeInputControl} />;
}

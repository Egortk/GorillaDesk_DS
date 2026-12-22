import { useState } from 'react';
import { FieldBoundary, useFieldProps } from '../../lib/field';
import type { SelectMode } from '../../lib/select';
import { LabelledField } from '../Field/FieldShell';
import type { LabelledFieldProps } from '../Field/labelProps';
import { SegmentedControl, SegmentedControlItem } from '../SegmentedControl/SegmentedControl';
import { TimeGroup, TimeSelect, minuteOptions, pad } from './TimeSelect';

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
      <TimeGroup
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-describedby={ariaDescribedby}
        isStatic={isStatic}
        className={className}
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
      </TimeGroup>
    </FieldBoundary>
  );
}

/** Time of day in 12-hour format: hours, minutes and AM / PM joined in one field. */
export function TimeInput(props: TimeInputProps) {
  return <LabelledField props={props} control={TimeInputControl} />;
}

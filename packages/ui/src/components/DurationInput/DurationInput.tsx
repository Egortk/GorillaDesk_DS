import { useState } from 'react';
import { FieldBoundary, useFieldProps } from '../../lib/field';
import type { SelectMode } from '../../lib/select';
import { LabelledField } from '../Field/FieldShell';
import type { LabelledFieldProps } from '../Field/labelProps';
import { TimeGroup, TimeSelect, minuteOptions } from '../TimeInput/TimeSelect';

export interface DurationInputProps extends LabelledFieldProps {
  /** Controlled duration in minutes, 90 for 1 h 30 m; null = empty. */
  value?: number | null;
  /** Duration at first (uncontrolled), in minutes. */
  defaultValue?: number | null;
  /** Called with the new duration in minutes. The first choice in either menu sets the value; the other part counts as 00. */
  onChange?: (value: number) => void;
  /** Step of the minutes menu. Default 5. A value between the steps is added to the menu. */
  minuteStep?: number;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  /** Makes the duration required and shows the marker after the label. */
  isRequired?: boolean;
  /** Names the group for screen readers. Default "Duration" (`label` or a Field label replaces it). */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  className?: string;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);

/** Whole minutes; anything that is not a duration is an empty field. */
function toMinutes(value: number | null | undefined): number | null {
  return value == null || !Number.isFinite(value) || value < 0 ? null : Math.round(value);
}

function DurationInputControl(durationProps: Omit<DurationInputProps, keyof LabelledFieldProps>) {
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
    'aria-label': ariaLabel = 'Duration',
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
  } = useFieldProps(durationProps, ['isDisabled', 'isInvalid', 'isReadOnly', 'isRequired']);
  const [innerValue, setInnerValue] = useState(defaultValue);
  const total = toMinutes(value === undefined ? innerValue : value);
  const hours = total === null ? null : Math.floor(total / 60);
  const minutes = total === null ? null : total % 60;
  const mode: SelectMode = isDisabled ? 'disabled' : isReadOnly ? 'readonly' : isInvalid ? 'invalid' : 'normal';

  const update = (nextHours: number, nextMinutes: number) => {
    const next = nextHours * 60 + nextMinutes;
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  return (
    <FieldBoundary>
      <TimeGroup
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-describedby={ariaDescribedby}
        isStatic={mode === 'disabled' || mode === 'readonly'}
        className={className}
      >
        <TimeSelect
          label="Hours"
          unit="h"
          // A longer value from outside stays visible and can be kept.
          options={hours !== null && hours >= HOURS.length ? [...HOURS, hours] : HOURS}
          value={hours}
          onChange={(next) => update(next, minutes ?? 0)}
          mode={mode}
          isRequired={isRequired}
          className="rounded-s-md"
        />
        <TimeSelect
          label="Minutes"
          unit="m"
          options={minuteOptions(minuteStep, minutes)}
          value={minutes}
          onChange={(next) => update(hours ?? 0, next)}
          mode={mode}
          isRequired={isRequired}
          className="rounded-e-md"
        />
      </TimeGroup>
    </FieldBoundary>
  );
}

/** How long something takes: hours and minutes joined in one field, the value is a number of minutes. */
export function DurationInput(props: DurationInputProps) {
  return <LabelledField props={props} control={DurationInputControl} />;
}

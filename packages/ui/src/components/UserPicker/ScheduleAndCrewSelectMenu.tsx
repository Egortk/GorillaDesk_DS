import { useState } from 'react';
import { Button } from '../Button/Button';
import { SegmentedControl, SegmentedControlItem } from '../SegmentedControl/SegmentedControl';
import { PickerList, PickerPopover, PRIMARY_LABEL, renderUser, useValue, userRow, type PickerPopoverProps, type PickerUser } from './picker';

export type ScheduleAndCrewVariant = 'schedule' | 'crew';

export interface ScheduleAndCrewList {
  users: PickerUser[];
  /** Ids of the selected users (controlled). */
  value?: string[];
  /** Ids of the users selected at first (uncontrolled). */
  defaultValue?: string[];
  /** schedule: called on every choice. crew: called when Apply is pressed. */
  onChange?: (value: string[]) => void;
}

export interface ScheduleAndCrewSelectMenuProps extends PickerPopoverProps {
  /** Accessible name of the menu, for example "Assign job". */
  'aria-label': string;
  /** The Schedule list; a choice applies at once. */
  schedule: ScheduleAndCrewList;
  /** The Crew list; choices apply with the Apply button, which also closes the menu. Closing it another way drops them. */
  crew: ScheduleAndCrewList;
  /** The list that shows (controlled). */
  variant?: ScheduleAndCrewVariant;
  /** The list that shows at first (uncontrolled). */
  defaultVariant?: ScheduleAndCrewVariant;
  onVariantChange?: (variant: ScheduleAndCrewVariant) => void;
  scheduleLabel?: string;
  crewLabel?: string;
  applyLabel?: string;
  /** Text of the mark on users with isPrimary. */
  primaryLabel?: string;
}

type Labels = Required<Pick<ScheduleAndCrewSelectMenuProps, 'scheduleLabel' | 'crewLabel' | 'applyLabel' | 'primaryLabel'>>;

interface ContentProps extends Labels {
  label: string;
  variant: ScheduleAndCrewVariant;
  setVariant: (variant: ScheduleAndCrewVariant) => void;
  schedule: { users: PickerUser[]; value: string[]; setValue: (value: string[]) => void };
  crew: { users: PickerUser[]; value: string[]; setValue: (value: string[]) => void };
  close: () => void;
}

/** Mounted only while the menu is open, so the crew draft starts from the applied value every time. */
function Content({ label, variant, setVariant, schedule, crew, close, scheduleLabel, crewLabel, applyLabel, primaryLabel }: ContentProps) {
  const [draft, setDraft] = useState(crew.value);
  const isCrew = variant === 'crew';
  const users = isCrew ? crew.users : schedule.users;
  return (
    <>
      <SegmentedControl aria-label={label} isFullWidth className="shrink-0" value={variant} onChange={(next) => setVariant(next as ScheduleAndCrewVariant)}>
        <SegmentedControlItem value="schedule">{scheduleLabel}</SegmentedControlItem>
        <SegmentedControlItem value="crew">{crewLabel}</SegmentedControlItem>
      </SegmentedControl>
      <PickerList
        key={variant}
        aria-label={isCrew ? crewLabel : scheduleLabel}
        className="flex-1 p-0!"
        rows={users.map(userRow)}
        value={isCrew ? draft : schedule.value}
        onChange={isCrew ? setDraft : schedule.setValue}
      >
        {users.map((user) => renderUser(user, primaryLabel))}
      </PickerList>
      {isCrew && (
        <Button
          variant="primary"
          className="w-full justify-center"
          onPress={() => {
            crew.setValue(draft);
            close();
          }}
        >
          {applyLabel}
        </Button>
      )}
    </>
  );
}

/** Menu that assigns a schedule or a crew. Opens from a UserSelectButton in a DialogTrigger. */
export function ScheduleAndCrewSelectMenu({
  'aria-label': label,
  schedule,
  crew,
  variant: variantProp,
  defaultVariant = 'schedule',
  onVariantChange,
  scheduleLabel = 'Schedule',
  crewLabel = 'Crew',
  applyLabel = 'Apply',
  primaryLabel = PRIMARY_LABEL,
  ...popover
}: ScheduleAndCrewSelectMenuProps) {
  const [variant, setVariant] = useValue(variantProp, defaultVariant, onVariantChange);
  const [scheduleValue, setSchedule] = useValue(schedule.value, schedule.defaultValue ?? [], schedule.onChange);
  const [crewValue, setCrew] = useValue(crew.value, crew.defaultValue ?? [], crew.onChange);
  return (
    // Height: up to twelve rows (384 px; Figma draws 386, there is no token for it), then the list scrolls.
    <PickerPopover {...popover} label={label} dialogClassName="max-h-[calc(12*var(--spacing-control-height-md))] w-control-width-xl gap-(--space-3xs) p-(--space-xs)">
      {(close) => (
        <Content
          {...{ label, variant, setVariant, close, scheduleLabel, crewLabel, applyLabel, primaryLabel }}
          schedule={{ users: schedule.users, value: scheduleValue, setValue: setSchedule }}
          crew={{ users: crew.users, value: crewValue, setValue: setCrew }}
        />
      )}
    </PickerPopover>
  );
}

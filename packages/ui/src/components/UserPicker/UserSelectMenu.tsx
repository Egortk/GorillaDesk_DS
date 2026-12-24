import { PickerList, PickerPopover, PRIMARY_LABEL, renderUser, useValue, userRow, type PickerPopoverProps, type PickerUser } from './picker';

export interface UserSelectMenuProps extends PickerPopoverProps {
  /** Accessible name of the menu, for example "Assign users". */
  'aria-label': string;
  users: PickerUser[];
  /** single: rows without a checkbox, a choice closes the menu. multiple: rows with a checkbox, the menu stays open. */
  selectionMode?: 'single' | 'multiple';
  /** Ids of the selected users (controlled). With selectionMode="single" at most one. */
  value?: string[];
  /** Ids of the users selected at first (uncontrolled). */
  defaultValue?: string[];
  /** Called with the ids on every choice. */
  onChange?: (value: string[]) => void;
  /** Text of the mark on users with isPrimary. */
  primaryLabel?: string;
}

/** Menu with a list of users. Opens from a UserSelectButton in a DialogTrigger. */
export function UserSelectMenu({ 'aria-label': label, users, selectionMode = 'multiple', value: valueProp, defaultValue = [], onChange, primaryLabel = PRIMARY_LABEL, ...popover }: UserSelectMenuProps) {
  const [value, setValue] = useValue(valueProp, defaultValue, onChange);
  const isSingle = selectionMode === 'single';
  return (
    <PickerPopover {...popover} label={label} dialogClassName="w-control-width-xl">
      {(close) => (
        <PickerList
          aria-label={label}
          autoFocus
          selectionMode={selectionMode}
          rows={users.map(userRow)}
          value={value}
          onChange={(next) => {
            setValue(next);
            if (isSingle) close();
          }}
        >
          {users.map((user) => renderUser(user, primaryLabel, !isSingle))}
        </PickerList>
      )}
    </PickerPopover>
  );
}

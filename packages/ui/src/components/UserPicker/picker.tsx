// Shared by the user menus (Figma page User Picker). Only the types are exported from the package.
import { useState, type ReactNode } from 'react';
import { Dialog, type Selection } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { UserAvatar } from '../Avatar/UserAvatar';
import { ListBox, type ListBoxProps } from '../ListBox/ListBox';
import { ListBoxItem } from '../ListBox/ListBoxItem';
import { Lozenge } from '../Lozenge/Lozenge';
import { Popover, type PopoverProps } from '../Popover/Popover';

export interface PickerUser {
  id: string;
  name: string;
  /** Photo URL. Without it the default system avatar shows. */
  avatarSrc?: string;
  /** The main technician when several are assigned: shows the "Primary" mark. It has nothing to do with being selected. */
  isPrimary?: boolean;
}

export interface PickerGroup {
  id: string;
  name: string;
  users: PickerUser[];
}

/** Props of a menu that go to its Popover. */
export type PickerPopoverProps = Pick<PopoverProps, 'placement' | 'offset' | 'isOpen' | 'defaultOpen' | 'onOpenChange' | 'triggerRef' | 'className'>;

export const PRIMARY_LABEL = 'Primary';

/** Value kept by the parent (`value`) or by the menu itself (`defaultValue`). */
export function useValue<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [inner, setInner] = useState(defaultValue);
  const set = (next: T) => {
    setInner(next);
    onChange?.(next);
  };
  return [value === undefined ? inner : value, set] as const;
}

/** The Popover and the dialog in it; as wide as its content, not as the trigger. */
export function PickerPopover({ label, className, dialogClassName, children, ...props }: PickerPopoverProps & { label: string; dialogClassName?: string; children: (close: () => void) => ReactNode }) {
  return (
    <Popover placement="bottom start" {...props} className={cx('min-w-0!', className)}>
      <Dialog aria-label={label} className={cx('flex min-h-0 flex-col outline-none', dialogClassName)}>
        {({ close }) => children(close)}
      </Dialog>
    </Popover>
  );
}

/** A row of a list that stands for one user or for several (a group, "all"). */
export interface PickerRow {
  key: string;
  ids: string[];
}

export const userRow = (user: PickerUser): PickerRow => ({ key: user.id, ids: [user.id] });
// The prefix keeps a group apart from a user with the same id.
export const groupRow = (group: PickerGroup): PickerRow => ({ key: `group:${group.id}`, ids: group.users.map((user) => user.id) });

const isAll = (row: PickerRow, value: string[]) => row.ids.length > 0 && row.ids.every((id) => value.includes(id));
/** Some of the row's users are selected, but not all. */
export const isPartial = (row: PickerRow, value: string[]) => !isAll(row, value) && row.ids.some((id) => value.includes(id));

interface PickerListProps extends Pick<ListBoxProps<object>, 'selectionMode' | 'autoFocus' | 'className'> {
  'aria-label': string;
  rows: PickerRow[];
  /** Ids of the selected users. */
  value: string[];
  onChange: (value: string[]) => void;
  children: ReactNode;
}

/** ListBox whose selection is a list of user ids; a group row adds or removes all its users. */
export function PickerList({ rows, value, onChange, selectionMode = 'multiple', ...props }: PickerListProps) {
  const before = rows.filter((row) => isAll(row, value)).map((row) => row.key);
  const change = (selection: Selection) => {
    const after = (row: PickerRow) => selection === 'all' || selection.has(row.key);
    if (selectionMode === 'single') return onChange(rows.filter(after).flatMap((row) => row.ids));
    const next = new Set(value);
    for (const row of rows) {
      if (after(row) === before.includes(row.key)) continue;
      for (const id of row.ids) {
        if (after(row)) next.add(id);
        else next.delete(id);
      }
    }
    onChange([...next]);
  };
  // Escape closes the menu; by default React Aria would first clear the selection.
  return <ListBox {...props} selectionMode={selectionMode} selectedKeys={before} onSelectionChange={change} escapeKeyBehavior="none" />;
}

/** ListBoxItem of a user: avatar, name and the "Primary" mark. */
export function renderUser(user: PickerUser, primaryLabel: string, hasCheckbox = true) {
  return (
    <ListBoxItem
      key={user.id}
      id={user.id}
      hasCheckbox={hasCheckbox}
      leading={<UserAvatar size="sm" name={user.name} src={user.avatarSrc} />}
      badge={
        user.isPrimary ? (
          <Lozenge intent="warning" emphasis="solid" size="xs">
            {primaryLabel}
          </Lozenge>
        ) : undefined
      }
    >
      {user.name}
    </ListBoxItem>
  );
}

/** ListBoxItem of a group or of "all": no avatar, a dash while only some of its users are selected. */
export function renderGroup(row: PickerRow, name: string, value: string[]) {
  return (
    <ListBoxItem key={row.key} id={row.key} isIndeterminate={isPartial(row, value)}>
      {name}
    </ListBoxItem>
  );
}

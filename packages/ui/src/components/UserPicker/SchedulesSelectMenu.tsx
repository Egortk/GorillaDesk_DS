import { Children, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Button } from '../Button/Button';
import { ListBoxSection } from '../ListBox/ListBox';
import { ListHeader } from '../ListBox/ListHeader';
import { ListSeparator } from '../ListBox/ListSeparator';
import { Switch } from '../Switch/Switch';
import { InfoTip } from '../Tooltip/InfoTip';
import { groupRow, PickerList, PickerPopover, PRIMARY_LABEL, renderGroup, renderUser, useValue, userRow, type PickerGroup, type PickerPopoverProps, type PickerUser } from './picker';

export interface SchedulesSelectMenuProps extends PickerPopoverProps {
  /** Accessible name of the menu, for example "Schedules". */
  'aria-label': string;
  /** Users without a group. */
  users: PickerUser[];
  /** Each group is a row on the left and a card with its users on the right. */
  groups: PickerGroup[];
  /** Ids of the selected users (controlled). A group is selected when all its users are. */
  value?: string[];
  /** Ids of the users selected at first (uncontrolled). */
  defaultValue?: string[];
  /** Called with the ids when Update is pressed; the menu closes. Closing it another way drops the changes. */
  onChange?: (value: string[]) => void;
  /** The Work Pool switch (controlled). */
  isWorkPoolSelected?: boolean;
  defaultWorkPoolSelected?: boolean;
  /** Called at once, without Update. */
  onWorkPoolChange?: (isSelected: boolean) => void;
  /** Hint in a tooltip on "?" after "Work Pool". */
  workPoolInfo?: ReactNode;
  updateLabel?: string;
  allLabel?: string;
  groupsLabel?: string;
  usersLabel?: string;
  workPoolLabel?: string;
  onLabel?: string;
  offLabel?: string;
  /** Text of the mark on users with isPrimary. */
  primaryLabel?: string;
}

type Labels = Required<Pick<SchedulesSelectMenuProps, 'updateLabel' | 'allLabel' | 'groupsLabel' | 'usersLabel' | 'workPoolLabel' | 'onLabel' | 'offLabel' | 'primaryLabel'>>;

interface ContentProps extends Labels, Pick<SchedulesSelectMenuProps, 'users' | 'groups' | 'workPoolInfo'> {
  value: string[];
  onUpdate: (value: string[]) => void;
  isWorkPool: boolean;
  setWorkPool: (isSelected: boolean) => void;
}

// Figma height 448 px has no token of its own: it is fourteen 32 px rows. In a lower window the
// whole menu scrolls.
const HEIGHT = 'h-[calc(14*var(--spacing-control-height-md))]';
const LINE = 'border-environment-border-default';

/**
 * Cards fill a column, then start the next one, and the menu grows in width. Browsers do not reliably give a wrapping
 * column its full width (Chrome keeps the width from before the rows rendered), so it is measured.
 */
function Columns({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = ref.current!;
    const measure = () => {
      const cards = [...box.children].map((card) => card.getBoundingClientRect());
      const { paddingLeft, paddingRight } = getComputedStyle(box);
      const columns = cards.length > 0 ? Math.max(...cards.map((card) => card.right)) - Math.min(...cards.map((card) => card.left)) : 0;
      box.style.width = `${columns + parseFloat(paddingLeft) + parseFloat(paddingRight)}px`;
    };
    measure();
    // The rows render after the first layout and can change later: every new card height can move cards to other columns.
    const observer = new ResizeObserver(measure);
    for (const card of box.children) observer.observe(card);
    return () => observer.disconnect();
  }, [children]);
  return (
    <div ref={ref} className={cx('flex shrink-0 flex-col flex-wrap content-start gap-(--space-md) p-(--space-lg)', HEIGHT)}>
      {/* Own boxes to measure: React Aria replaces the list element while it collects the rows. A long group scrolls in its card. */}
      {Children.map(children, (card) => card && <div className="flex max-h-full w-control-width-xl shrink-0 flex-col">{card}</div>)}
    </div>
  );
}

/** Mounted only while the menu is open, so the draft starts from the applied value every time. */
function Content({ users, groups, value, onUpdate, isWorkPool, setWorkPool, workPoolInfo, updateLabel, allLabel, groupsLabel, usersLabel, workPoolLabel, onLabel, offLabel, primaryLabel }: ContentProps) {
  const [draft, setDraft] = useState(value);
  const workPoolId = useId();
  const groupRows = groups.map(groupRow);
  const all = { key: 'all', ids: [...new Set([...users.map((user) => user.id), ...groupRows.flatMap((row) => row.ids)])] };
  const list = { value: draft, onChange: setDraft };
  return (
    <>
      <div className={cx('flex w-control-width-xl shrink-0 flex-col border-e-(length:--border-width-md)', LINE)}>
        <div className={cx('flex shrink-0 flex-col border-b-(length:--border-width-md) p-(--space-lg)', LINE)}>
          <Button variant="primary" className="w-full justify-center" onPress={() => onUpdate(draft)}>
            {updateLabel}
          </Button>
        </div>
        <PickerList {...list} aria-label={groupsLabel} className="flex-1" rows={[all, ...groupRows]}>
          {renderGroup(all, allLabel, draft)}
          {groups.length > 0 && <ListSeparator />}
          {groups.length > 0 && (
            <ListBoxSection>
              <ListHeader>{groupsLabel}</ListHeader>
              {groups.map((group, i) => renderGroup(groupRows[i]!, group.name, draft))}
            </ListBoxSection>
          )}
        </PickerList>
        <div className={cx('flex shrink-0 items-center gap-(--space-md) border-t-(length:--border-width-md) p-(--space-lg)', LINE)}>
          <div className="flex h-control-height-sm min-w-0 flex-1 items-center gap-(--space-2xs)">
            <span id={workPoolId} className="truncate font-ui text-label-md text-field-label-default">
              {workPoolLabel}
            </span>
            {workPoolInfo != null && <InfoTip labelId={workPoolId}>{workPoolInfo}</InfoTip>}
          </div>
          <Switch aria-labelledby={workPoolId} isSelected={isWorkPool} onChange={setWorkPool} className="shrink-0">
            {isWorkPool ? onLabel : offLabel}
          </Switch>
        </div>
      </div>
      <div className="flex min-w-0 overflow-x-auto">
        <Columns>
          {users.length > 0 && (
            <PickerList {...list} aria-label={usersLabel} rows={users.map(userRow)}>
              {users.map((user) => renderUser(user, primaryLabel))}
            </PickerList>
          )}
          {groups.map((group, i) => (
            <PickerList
              {...list}
              key={group.id}
              aria-label={group.name}
              className="rounded-md bg-interactive-neutral-transparent-bg-default"
              rows={[groupRows[i]!, ...group.users.map(userRow)]}
            >
              {renderGroup(groupRows[i]!, group.name, draft)}
              {group.users.map((user) => renderUser(user, primaryLabel))}
            </PickerList>
          ))}
        </Columns>
      </div>
    </>
  );
}

/** Menu that chooses whose schedules show, by user and by group. Opens from any button in a DialogTrigger. */
export function SchedulesSelectMenu({
  'aria-label': label,
  users,
  groups,
  value: valueProp,
  defaultValue = [],
  onChange,
  isWorkPoolSelected,
  defaultWorkPoolSelected = false,
  onWorkPoolChange,
  workPoolInfo,
  updateLabel = 'Update',
  allLabel = 'All Schedules',
  groupsLabel = 'Groups',
  usersLabel = 'Users',
  workPoolLabel = 'Work Pool',
  onLabel = 'On',
  offLabel = 'Off',
  primaryLabel = PRIMARY_LABEL,
  ...popover
}: SchedulesSelectMenuProps) {
  const [value, setValue] = useValue(valueProp, defaultValue, onChange);
  const [isWorkPool, setWorkPool] = useValue(isWorkPoolSelected, defaultWorkPoolSelected, onWorkPoolChange);
  return (
    <PickerPopover {...popover} label={label} className={cx('max-w-[calc(100vw-2*var(--space-lg))]', popover.className)} dialogClassName={cx('shrink-0 flex-row!', HEIGHT)}>
      {(close) => (
        <Content
          {...{ users, groups, value, isWorkPool, setWorkPool, workPoolInfo, updateLabel, allLabel, groupsLabel, usersLabel, workPoolLabel, onLabel, offLabel, primaryLabel }}
          onUpdate={(next) => {
            setValue(next);
            close();
          }}
        />
      )}
    </PickerPopover>
  );
}

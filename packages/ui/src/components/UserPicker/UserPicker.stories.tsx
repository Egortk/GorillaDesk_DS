import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { SAMPLE } from '../../docs/avatars';
import { Force, Matrix } from '../../docs/helpers';
import { Button } from '../Button/Button';
import type { PickerUser } from './picker';
import { ScheduleAndCrewSelectMenu } from './ScheduleAndCrewSelectMenu';
import { SchedulesSelectMenu } from './SchedulesSelectMenu';
import { UserSelectButton } from './UserSelectButton';
import { UserSelectMenu } from './UserSelectMenu';

const NAMES = ['Zane Cooper', 'Rebecca Moore', 'Alex Tran', 'Maria Lopez', 'Chris Moreschi', 'Dana Hill', 'Omar Reed', 'Ivy Chen', 'Noah Price', 'Lena Fox', 'Sam Ortiz', 'Kate Wells', 'Leo Grant'];
const PHOTOS = [SAMPLE.zane, SAMPLE.rebecca, undefined];
const USERS: PickerUser[] = NAMES.map((name, i) => ({ id: `u${i}`, name, avatarSrc: PHOTOS[i % 3] }));
const pick = (ids: string[], users = USERS) => users.filter((user) => ids.includes(user.id));

const meta = {
  title: 'Components/UserPicker',
  component: UserSelectButton,
  subcomponents: { UserSelectMenu, ScheduleAndCrewSelectMenu, SchedulesSelectMenu } as never,
  args: { 'aria-label': 'Assigned users', users: USERS },
  argTypes: { users: { control: false } },
  parameters: { layout: 'padded', controls: { include: ['max', 'isDisabled'] } },
} satisfies Meta<typeof UserSelectButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { max: 6, isDisabled: false } };

/** UserSelectButton: every Figma state; "none" is state=unselect. hover / active / focused are forced. */
export const ButtonStates: Story = {
  render: () => (
    <Matrix
      rows={['default', 'hover', 'active', 'focused', 'disabled']}
      cols={['many', 'few', 'none']}
      render={(state, col) => (
        <Force state={state === 'disabled' ? 'default' : state}>
          <UserSelectButton aria-label={`${state} ${col}`} isDisabled={state === 'disabled'} users={col === 'many' ? USERS : col === 'few' ? USERS.slice(0, 3) : []} />
        </Force>
      )}
    />
  ),
};

/** Several users: rows with checkboxes, the menu stays open and every choice applies at once. */
export const Multiple: Story = {
  render: function Render() {
    const [value, setValue] = useState(['u3', 'u6', 'u7']);
    return (
      <DialogTrigger defaultOpen>
        <UserSelectButton aria-label="Assigned users" users={pick(value)} />
        <UserSelectMenu aria-label="Assign users" users={USERS} value={value} onChange={setValue} />
      </DialogTrigger>
    );
  },
};

/** One user: no checkboxes, a choice closes the menu. isPrimary marks the main technician. */
export const Single: Story = {
  render: function Render() {
    const [value, setValue] = useState(['u3']);
    return (
      <DialogTrigger defaultOpen>
        <UserSelectButton aria-label="Assigned user" users={pick(value)} />
        <UserSelectMenu aria-label="Assign user" selectionMode="single" users={USERS.map((user) => ({ ...user, isPrimary: user.id === 'u3' }))} value={value} onChange={setValue} />
      </DialogTrigger>
    );
  },
};

function ScheduleAndCrewDemo({ variant }: { variant: 'schedule' | 'crew' }) {
  const [schedule, setSchedule] = useState(['u3', 'u6', 'u7']);
  const [crew, setCrew] = useState(['u0', 'u1']);
  const [shown, setShown] = useState(variant);
  return (
    <DialogTrigger defaultOpen>
      <UserSelectButton aria-label="Assigned users" users={pick(shown === 'crew' ? crew : schedule)} />
      <ScheduleAndCrewSelectMenu
        aria-label="Assign job"
        variant={shown}
        onVariantChange={setShown}
        schedule={{ users: USERS, value: schedule, onChange: setSchedule }}
        crew={{ users: USERS, value: crew, onChange: setCrew }}
      />
    </DialogTrigger>
  );
}

/** Schedule: a choice applies at once. */
export const Schedule: Story = { render: () => <ScheduleAndCrewDemo variant="schedule" /> };

/** Crew: choices apply with Apply. */
export const Crew: Story = { render: () => <ScheduleAndCrewDemo variant="crew" /> };

/** Users and groups. A group is a row on the left and a card on the right; partly selected groups show a dash. */
export const Schedules: Story = {
  render: function Render() {
    const [value, setValue] = useState(['u3', 'g2-0', 'g2-1', 'g2-2', 'g2-3', 'g2-4', 'g2-5', 'g3-1', 'g3-3']);
    const members = (group: string, count: number) => USERS.slice(0, count).map((user, i) => ({ ...user, id: `${group}-${i}` }));
    return (
      <DialogTrigger defaultOpen>
        <Button>{`Schedules (${value.length})`}</Button>
        <SchedulesSelectMenu
          aria-label="Schedules"
          users={USERS.slice(0, 6)}
          groups={[
            { id: 'g1', name: 'North crew', users: members('g1', 4) },
            { id: 'g2', name: 'South crew', users: members('g2', 6) },
            { id: 'g3', name: 'Night shift', users: members('g3', 4) },
          ]}
          value={value}
          onChange={setValue}
          workPoolInfo="Jobs that are not assigned to anyone yet"
        />
      </DialogTrigger>
    );
  },
};

/** Edge cases: a group longer than the menu scrolls in its card; more columns than fit the window scroll sideways. */
export const ManyGroups: Story = {
  render: () => {
    const group = (id: string, name: string, count: number) => ({ id, name, users: Array.from({ length: count }, (_, i) => ({ id: `${id}-${i}`, name: `${NAMES[i % NAMES.length]} ${i + 1}` })) });
    return (
      <DialogTrigger defaultOpen>
        <Button>Schedules</Button>
        <SchedulesSelectMenu
          aria-label="Schedules"
          users={[]}
          groups={[group('a', 'Long group', 20), ...['B', 'C', 'D', 'E', 'F'].map((name) => group(name, `A group with a long name ${name}`, 8))]}
          defaultValue={['a-0']}
        />
      </DialogTrigger>
    );
  },
};

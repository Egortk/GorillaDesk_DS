import type { Meta, StoryObj } from '@storybook/react-vite';
import { AccountIcon, Force, Matrix, MoreVerticalIcon, PlusIcon } from '../../docs/helpers';
import { Badge } from '../Badge/Badge';
import { IconButton } from '../IconButton/IconButton';
import { ListHeader } from '../ListBox/ListHeader';
import { ListSeparator } from '../ListBox/ListSeparator';
import { Lozenge } from '../Lozenge/Lozenge';
import { Popover } from '../Popover/Popover';
import { Menu, MenuSection, MenuTrigger, SubmenuTrigger } from './Menu';
import { MenuItem } from './MenuItem';

const meta = {
  title: 'Components/Menu',
  component: Menu,
  args: { 'aria-label': 'Job actions' },
  parameters: { controls: { include: [] } },
  render: (args) => (
    <Menu {...args} className="w-60">
      <MenuItem id="edit" leading={<AccountIcon />}>
        Edit
      </MenuItem>
      <MenuItem id="duplicate" leading={<PlusIcon />}>
        Duplicate
      </MenuItem>
      <MenuItem id="archive" isDisabled>
        Archive
      </MenuItem>
      <MenuItem id="delete" intent="danger">
        Delete
      </MenuItem>
    </Menu>
  ),
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** A "more" button that opens the menu in a Popover. */
export const WithTrigger: Story = {
  render: () => (
    <MenuTrigger>
      <IconButton aria-label="More actions" icon={<MoreVerticalIcon />} />
      <Popover placement="bottom end">
        <Menu aria-label="Job actions" className="w-60" onAction={(key) => console.log('action', key)}>
          <MenuItem id="edit">Edit</MenuItem>
          <MenuItem id="duplicate">Duplicate</MenuItem>
          <MenuItem id="delete" intent="danger">
            Delete
          </MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
};

const STATES = ['default', 'hover', 'active', 'disabled'] as const;
const INTENTS = ['neutral', 'danger'] as const;

/** MenuItem: every Figma variant (state × intent). hover / active are forced. */
export const ItemStates: Story = {
  render: () => (
    <Matrix
      rows={STATES}
      cols={INTENTS}
      render={(state, intent) => (
        <Force state={state === 'hover' || state === 'active' ? state : 'default'} target="[role=menuitem]">
          <Menu aria-label={`${state} ${intent}`} className="w-60" disabledKeys={state === 'disabled' ? ['a'] : []}>
            <MenuItem id="a" intent={intent} leading={<AccountIcon />} badge={<Badge intent="neutral">16</Badge>}>
              Label
            </MenuItem>
          </Menu>
        </Force>
      )}
    />
  ),
};

/** Description, trailing content, badge and a submenu (chevron shows on its own). */
export const Content: Story = {
  render: () => (
    <Menu aria-label="Content" className="w-72">
      <MenuItem id="desc" description="Copies the job with the same customer">
        Duplicate job
      </MenuItem>
      <MenuItem id="trailing" leading={<AccountIcon />} trailing={<Lozenge size="xs">New</Lozenge>}>
        Assign technician
      </MenuItem>
      <MenuItem id="badge" badge={<Badge intent="neutral">3</Badge>}>
        Open invoices
      </MenuItem>
      <SubmenuTrigger>
        <MenuItem id="move">Move to…</MenuItem>
        <Popover>
          <Menu aria-label="Move to" className="w-48">
            <MenuItem id="today">Today</MenuItem>
            <MenuItem id="tomorrow">Tomorrow</MenuItem>
          </Menu>
        </Popover>
      </SubmenuTrigger>
    </Menu>
  ),
};

/** Groups: ListHeader names a section, ListSeparator splits groups edge to edge. */
export const Sections: Story = {
  render: () => (
    <div className="w-60 rounded-lg bg-environment-surface-overlay shadow-elevation">
      <Menu aria-label="Job actions">
        <MenuSection>
          <ListHeader>Job</ListHeader>
          <MenuItem id="edit">Edit</MenuItem>
          <MenuItem id="duplicate">Duplicate</MenuItem>
        </MenuSection>
        <MenuSection>
          <ListHeader>Schedule</ListHeader>
          <MenuItem id="reschedule">Reschedule</MenuItem>
        </MenuSection>
        <ListSeparator />
        <MenuSection aria-label="Danger zone">
          <MenuItem id="delete" intent="danger">
            Delete
          </MenuItem>
        </MenuSection>
      </Menu>
    </div>
  ),
};

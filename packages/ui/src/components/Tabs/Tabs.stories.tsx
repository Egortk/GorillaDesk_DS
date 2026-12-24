import type { Meta, StoryObj } from '@storybook/react-vite';
import { AccountIcon, Force, Matrix, MoreVerticalIcon, PlusIcon } from '../../docs/helpers';
import { Badge } from '../Badge/Badge';
import { Tab, TabList, TabPanel, Tabs, type TabsProps, type TabsSize } from './Tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  subcomponents: { TabList, Tab, TabPanel },
  args: { size: 'md', isFullWidth: false, isDisabled: false, children: null },
  parameters: { layout: 'padded', controls: { include: ['size', 'isFullWidth', 'isDisabled'] } },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const panel = 'pt-(--space-xl) font-ui text-body-md font-normal text-content-neutral-text-default';

function Customer(props: Omit<TabsProps, 'children'>) {
  return (
    <Tabs {...props}>
      <TabList aria-label="Customer">
        <Tab value="details">Details</Tab>
        <Tab value="jobs" badge={<Badge intent="neutral">16</Badge>}>
          Jobs
        </Tab>
        <Tab value="history">History</Tab>
      </TabList>
      <TabPanel value="details" className={panel}>
        Name, address and contacts.
      </TabPanel>
      <TabPanel value="jobs" className={panel}>
        Sixteen planned jobs.
      </TabPanel>
      <TabPanel value="history" className={panel}>
        Past visits and invoices.
      </TabPanel>
    </Tabs>
  );
}

export const Playground: Story = {
  render: ({ children: _, ...args }) => (
    <div className="w-96">
      <Customer {...args} />
    </div>
  ),
};

const SIZES = ['md', 'sm'] as const;

/** Figma size × fullWidth. */
export const Sizes: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-(--space-2xl)">
      {SIZES.map((size) => (
        <Customer key={size} size={size} />
      ))}
      {SIZES.map((size) => (
        <Customer key={size} size={size} isFullWidth />
      ))}
      <Customer isDisabled />
    </div>
  ),
};

/** Figma example: a label only on the first tab. A tab without a label needs aria-label. */
export const IconsOnly: Story = {
  render: () => (
    <div className="flex w-60 flex-col gap-(--space-2xl)">
      {SIZES.map((size) => (
        <Tabs key={size} size={size}>
          <TabList aria-label={`Schedule panel ${size}`}>
            <Tab value="pool" leadIcon={<PlusIcon />} badge={<Badge intent="warning">99+</Badge>}>
              Work Pool
            </Tab>
            <Tab value="tasks" leadIcon={<AccountIcon />} aria-label="Tasks" />
            <Tab value="notes" leadIcon={<MoreVerticalIcon />} aria-label="Notes" />
          </TabList>
        </Tabs>
      ))}
    </div>
  ),
};

/** Tabs that do not fit scroll sideways; a long label in full width is cut. */
export const Overflow: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-(--space-2xl)">
      {[false, true].map((isFullWidth) => (
        <Tabs key={String(isFullWidth)} isFullWidth={isFullWidth} defaultValue={isFullWidth ? 'a' : 'e'}>
          <TabList aria-label={isFullWidth ? 'Full width' : 'Scrolls'}>
            <Tab value="a">Service agreements</Tab>
            <Tab value="b">Invoices</Tab>
            <Tab value="c">Payments</Tab>
            {!isFullWidth && <Tab value="d">Documents</Tab>}
            {!isFullWidth && <Tab value="e">Communication</Tab>}
          </TabList>
        </Tabs>
      ))}
    </div>
  ),
};

const STATES = ['default', 'hover', 'active', 'focused', 'disabled'] as const;

function TabMatrix({ size }: { size: TabsSize }) {
  return (
    <Matrix
      rows={STATES}
      cols={['not selected', 'selected'] as const}
      render={(state, value) => (
        <Force state={state === 'disabled' ? 'default' : state} target="[data-shown]">
          <Tabs size={size} defaultValue={value === 'selected' ? 'shown' : 'other'}>
            <TabList aria-label={`${size} ${state} ${value}`}>
              <Tab
                value="shown"
                isDisabled={state === 'disabled'}
                leadIcon={<PlusIcon />}
                badge={
                  <Badge intent="neutral" emphasis={state === 'disabled' ? 'subtle' : 'solid'}>
                    16
                  </Badge>
                }
                data-shown
              >
                Label
              </Tab>
              <Tab value="other">Other</Tab>
            </TabList>
          </Tabs>
        </Force>
      )}
    />
  );
}

/** Figma _tabItem: state × isSelected. hover / active / focused are forced with data attributes. */
export const States: Story = {
  render: () => (
    <div className="flex gap-(--space-3xl)">
      <TabMatrix size="md" />
      <TabMatrix size="sm" />
    </div>
  ),
};

/** Dark theme. */
export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex w-fit gap-(--space-3xl) bg-environment-surface-default p-(--space-xl)">
      <TabMatrix size="md" />
      <TabMatrix size="sm" />
    </div>
  ),
};

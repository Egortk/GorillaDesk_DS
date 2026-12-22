import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AccountIcon, Force, Matrix } from '../../docs/helpers';
import { Badge } from '../Badge/Badge';
import { Lozenge } from '../Lozenge/Lozenge';
import { NavItem } from './NavItem';
import { Sidebar, SidebarSection } from './Sidebar';

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  subcomponents: { SidebarSection, NavItem },
  args: { 'aria-label': 'Settings', children: null },
  parameters: { controls: { disable: true } },
  // 240 px, the width in Figma. In the app the container sets it.
  decorators: [
    (Story, { parameters }) => (
      <div className={parameters.layout === 'padded' ? undefined : 'w-60'}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

const count = (n: number) => (
  <Badge intent="neutral" emphasis="solid">
    {n}
  </Badge>
);

/** Choosing a row changes the page. In the app use `href` with your router; here `onPress` keeps the story in place. */
function useNav(initial: string) {
  const [page, setPage] = useState(initial);
  return (name: string) => ({ children: name, isSelected: page === name, onPress: () => setPage(name) });
}

export const Playground: Story = {
  render: function Render({ children: _, ...args }) {
    const nav = useNav('Company');
    return (
      <Sidebar {...args}>
        <SidebarSection title="System settings">
          <NavItem {...nav('Company')} icon={<AccountIcon />} />
          <NavItem {...nav('Users')} icon={<AccountIcon />} badge={count(16)} />
          <NavItem {...nav('Locations')} icon={<AccountIcon />} />
          <NavItem {...nav('Billing')} icon={<AccountIcon />} isDisabled />
        </SidebarSection>
        <SidebarSection title="Reports">
          <NavItem
            icon={<AccountIcon />}
            items={
              <>
                <NavItem {...nav('SMS AI Agent')} icon={<AccountIcon />} />
                <NavItem {...nav('Voice AI Agent')} icon={<AccountIcon />} badge={count(3)} />
              </>
            }
          >
            AI Agent Reports
          </NavItem>
          <NavItem {...nav('Invoices')} icon={<AccountIcon />} />
        </SidebarSection>
        <NavItem {...nav('Integrations')} icon={<AccountIcon />} />
        <NavItem {...nav('Help')} icon={<AccountIcon />} />
      </Sidebar>
    );
  },
};

const STATES = ['default', 'hover', 'active', 'focused', 'disabled'] as const;

/** NavItem states with every part on. Hover, press and focus are CSS. */
export const States: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Matrix
      rows={STATES}
      cols={['default', 'selected', 'expandable'] as const}
      render={(state, kind) => (
        <div className="w-60">
          <Force state={state === 'disabled' ? 'default' : state} target="a, button">
            <Sidebar aria-label={`${state} ${kind}`}>
              <NavItem
                href="#page"
                icon={<AccountIcon />}
                badge={count(16)}
                isDisabled={state === 'disabled'}
                isSelected={kind === 'selected'}
                items={kind === 'expandable' ? <NavItem href="#nested">Nested</NavItem> : undefined}
              >
                Label
              </NavItem>
            </Sidebar>
          </Force>
        </div>
      )}
    />
  ),
};

/** Figma expandable + expanded: the nested rows get the arrow by themselves. A list with the current page opens by itself. */
export const Nested: Story = {
  render: () => (
    <Sidebar aria-label="Reports">
      <NavItem
        icon={<AccountIcon />}
        defaultExpanded
        items={
          <>
            <NavItem href="#sms" icon={<AccountIcon />}>
              SMS AI Agent
            </NavItem>
            <NavItem href="#voice">Voice AI Agent</NavItem>
          </>
        }
      >
        Open at first
      </NavItem>
      <NavItem
        icon={<AccountIcon />}
        items={
          <>
            <NavItem href="#open">Open leads</NavItem>
            <NavItem href="#won" isSelected>
              Won leads
            </NavItem>
          </>
        }
      >
        Has the current page
      </NavItem>
      <NavItem icon={<AccountIcon />} items={<NavItem href="#closed">Hidden</NavItem>}>
        Closed
      </NavItem>
    </Sidebar>
  ),
};

/** Trailing content, "?" with a tooltip, long labels, rows without an icon, a section without a title. */
export const Content: Story = {
  render: () => (
    <Sidebar aria-label="Customers">
      <SidebarSection aria-label="Views">
        <NavItem href="#all" badge={count(158)}>
          All customers
        </NavItem>
        <NavItem href="#new" trailing={<Lozenge intent="success">New</Lozenge>}>
          Leads
        </NavItem>
        <NavItem href="#long" icon={<AccountIcon />} badge={count(7)}>
          Agreements expiring in less than 60 days
        </NavItem>
        <NavItem href="#info" icon={<AccountIcon />} info="Customers without a visit in the last 12 months" badge={count(4)}>
          Inactive
        </NavItem>
        <NavItem href="#info-selected" icon={<AccountIcon />} info="Customers with an active agreement" isSelected>
          Agreements
        </NavItem>
        <NavItem href="#info-disabled" icon={<AccountIcon />} info="Ask an administrator for access" isDisabled>
          Archive
        </NavItem>
        <NavItem info="Lists that your team shares" items={<NavItem href="#shared">Shared</NavItem>}>
          Agreements expiring in less than 60 days
        </NavItem>
      </SidebarSection>
      <SidebarSection title="A very long section title that does not fit" hasSectionDivider={false}>
        <NavItem href="#one" icon={<AccountIcon />}>
          One
        </NavItem>
      </SidebarSection>
    </Sidebar>
  ),
};

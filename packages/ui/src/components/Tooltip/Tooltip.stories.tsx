import type { Meta, StoryObj } from '@storybook/react-vite';
import { AccountIcon, MoreVerticalIcon, PlusIcon } from '../../docs/helpers';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { IconButton } from '../IconButton/IconButton';
import { Input } from '../Input/Input';
import { Tooltip, TooltipTrigger } from './Tooltip';

const LONG = 'Shown to the customer in the booking confirmation and in every reminder that we send by email or text message';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  subcomponents: { TooltipTrigger },
  args: { children: 'Add customer', placement: 'top' },
  argTypes: { placement: { control: 'inline-radio', options: ['top', 'bottom', 'start', 'end'] }, children: { control: 'text' } },
  parameters: { controls: { include: ['children', 'placement'] } },
  render: (args) => (
    <TooltipTrigger>
      <IconButton aria-label="Add customer" icon={<PlusIcon />} />
      <Tooltip {...args} />
    </TooltipTrigger>
  ),
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover the button, or reach it with Tab. */
export const Playground: Story = {};

/** Always open, for review: one line, and a long text that wraps at 320 px. */
export const Open: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-(--space-section-xl) p-(--space-section-xl)">
      <TooltipTrigger isOpen>
        <Button>Short</Button>
        <Tooltip>Tooltip</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger isOpen>
        <Button>Long</Button>
        <Tooltip placement="bottom">{LONG}</Tooltip>
      </TooltipTrigger>
    </div>
  ),
};

/** After the first tooltip the next ones open without a delay. A trigger renders no element, so groups keep their borders. */
export const Toolbar: Story = {
  render: () => (
    <ButtonGroup aria-label="Customer">
      <TooltipTrigger>
        <IconButton aria-label="Add" icon={<PlusIcon />} />
        <Tooltip>Add</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger>
        <IconButton aria-label="Profile" icon={<AccountIcon />} />
        <Tooltip>Profile</Tooltip>
      </TooltipTrigger>
      <TooltipTrigger>
        <IconButton aria-label="More" icon={<MoreVerticalIcon />} />
        <Tooltip>More</Tooltip>
      </TooltipTrigger>
    </ButtonGroup>
  ),
};

/** The "?" next to a label is built in: the `info` prop of every field and of NavItem. */
export const Info: Story = {
  render: () => (
    <div className="w-80">
      <Input label="Reminder text" isRequired info={LONG} placeholder="Placeholder" />
    </div>
  ),
};

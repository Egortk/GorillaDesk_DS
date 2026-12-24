import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { FormActions } from './FormActions';

const noop = () => {};

const meta = {
  title: 'Components/FormActions',
  component: FormActions,
  args: { onCancel: noop, saveLabel: 'Save', cancelLabel: 'Cancel', deleteLabel: 'Delete', isPending: false, isSaveDisabled: false },
  argTypes: {
    onDelete: { name: 'onDelete (hasDelete)', options: ['off', 'on'], mapping: { off: undefined, on: noop }, control: 'inline-radio' },
    leading: { control: 'text' },
    saveLabel: { control: 'text' },
    cancelLabel: { control: 'text' },
    deleteLabel: { control: 'text' },
  },
  parameters: {
    layout: 'padded',
    controls: { include: ['onDelete (hasDelete)', 'leading', 'saveLabel', 'cancelLabel', 'deleteLabel', 'isPending', 'isSaveDisabled'] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { onDelete: noop } };

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-2xl)">
      <FormActions onCancel={noop} saveLabel="Create" />
      <FormActions onCancel={noop} onDelete={noop} />
      <FormActions onCancel={noop} onDelete={noop} leading={<Button>Duplicate</Button>} />
      <FormActions onCancel={noop} leading="Unsaved changes" />
      <FormActions onCancel={noop} onDelete={noop} isPending />
      <FormActions onCancel={noop} onDelete={noop} isSaveDisabled />
    </div>
  ),
};

/** Save submits the form, also with Enter in a field. The row sits edge to edge in the card. */
export const InForm: Story = {
  render: function Render() {
    const [isPending, setPending] = useState(false);
    const [status, setStatus] = useState<string>();
    return (
      <form
        className="overflow-hidden rounded-lg bg-environment-surface-default shadow-container"
        onSubmit={(event) => {
          event.preventDefault();
          setPending(true);
          setTimeout(() => {
            setPending(false);
            setStatus('Saved');
          }, 1500);
        }}
      >
        <div className="flex flex-col gap-(--space-xl) p-(--space-xl)">
          <Input label="Customer name" name="name" defaultValue="Green Garden LLC" />
          <Input label="Email" name="email" type="email" defaultValue="office@example.com" />
        </div>
        <FormActions isPending={isPending} onCancel={() => setStatus('Cancelled')} onDelete={() => setStatus('Delete pressed')} leading={status} />
      </form>
    );
  },
};

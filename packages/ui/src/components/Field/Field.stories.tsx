import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AddressInput } from '../AddressInput/AddressInput';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { CheckboxGroup } from '../CheckboxGroup/CheckboxGroup';
import { Input } from '../Input/Input';
import { ListBoxItem } from '../ListBox/ListBoxItem';
import { PhoneInput } from '../PhoneInput/PhoneInput';
import { Radio } from '../Radio/Radio';
import { RadioGroup } from '../RadioGroup/RadioGroup';
import { SearchField } from '../SearchField/SearchField';
import { Select } from '../Select/Select';
import { TextArea } from '../TextArea/TextArea';
import { Field } from './Field';

/** Story-only 24 px icon (the icon library is not in code yet). */
function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 1.3a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4ZM12 13.5c3.6 0 6.5 2 6.5 4.5v1.5h-13V18c0-2.5 2.9-4.5 6.5-4.5Zm0 1.3c-2.8 0-5 1.4-5.2 3.4h10.4c-.2-2-2.4-3.4-5.2-3.4Z" />
    </svg>
  );
}

const meta = {
  title: 'Components/Field',
  component: Field,
  args: {
    label: 'Field Label',
    labelPosition: 'top',
    labelWidth: 'sm',
    description: 'Description',
    errorMessage: 'Error message',
    isRequired: false,
    isDisabled: false,
    isReadOnly: false,
    isInvalid: false,
    children: null,
  },
  argTypes: {
    labelPosition: { control: 'inline-radio', options: ['top', 'side'] },
    labelWidth: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
  },
  parameters: { layout: 'padded', controls: { include: ['label', 'labelPosition', 'labelWidth', 'description', 'errorMessage', 'maxLength', 'isRequired', 'isDisabled', 'isReadOnly', 'isInvalid'] } },
  decorators: [(Story) => <div className="w-130">{Story()}</div>],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Field {...args}>
      <Input placeholder="Placeholder" />
    </Field>
  ),
};

/** Figma Field: label above. Each field from the slot's preferred values. */
export const Top: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Field label="First name" isRequired>
        <Input placeholder="Placeholder" />
      </Field>
      <Field label="Source">
        <Select placeholder="Select">
          <ListBoxItem id="web">Website</ListBoxItem>
          <ListBoxItem id="ref">Referral</ListBoxItem>
        </Select>
      </Field>
      <Field label="Customer">
        <SearchField placeholder="Search" />
      </Field>
      <Field label="Notes" maxLength={200}>
        <TextArea placeholder="Placeholder" rows={3} />
      </Field>
      <Field label="Service address">
        <AddressInput />
      </Field>
      <Field label="Phone">
        <PhoneInput />
      </Field>
      <Field label="Notify by">
        <CheckboxGroup defaultValue={['email']}>
          <Checkbox value="email">Email</Checkbox>
          <Checkbox value="sms">SMS</Checkbox>
        </CheckboxGroup>
      </Field>
      <Field label="Billing">
        <RadioGroup defaultValue="monthly">
          <Radio value="monthly">Monthly</Radio>
          <Radio value="yearly">Yearly</Radio>
        </RadioGroup>
      </Field>
    </div>
  ),
};

/** Figma FieldInline: label column on the left, one width per form so rows line up. */
export const Side: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-xs)">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((w) => (
        <Field key={w} label={`labelWidth="${w}"`} labelPosition="side" labelWidth={w}>
          <Input placeholder="Placeholder" />
        </Field>
      ))}
      <Field label="Notes" labelPosition="side" labelWidth="md" description="Visible to the technician" maxLength={200}>
        <TextArea placeholder="Placeholder" rows={3} />
      </Field>
    </div>
  ),
};

/** Figma _field-label: icon, required marker, trailing slot. */
export const LabelParts: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Field label="Assigned to" labelIcon={<UserIcon />}>
        <Input placeholder="Placeholder" />
      </Field>
      <Field label="Email" isRequired>
        <Input placeholder="Placeholder" />
      </Field>
      <Field
        label="Tags"
        labelTrailing={
          <Button size="sm" variant="default-subtle">
            Manage
          </Button>
        }
      >
        <Input placeholder="Placeholder" />
      </Field>
      <Field label="Open jobs" labelPosition="side" labelIcon={<UserIcon />} isRequired labelTrailing={<Badge>3</Badge>} labelWidth="lg">
        <Input placeholder="Placeholder" />
      </Field>
    </div>
  ),
};

/** Figma _field-helper: counter, description, error (shown only while invalid). */
export const Helper: Story = {
  render: function Render() {
    const [value, setValue] = useState('Gate code 4512');
    return (
      <div className="flex flex-col gap-(--space-section-sm)">
        <Field label="Description" description="Shown on the invoice">
          <Input placeholder="Placeholder" />
        </Field>
        <Field label="Email" isInvalid errorMessage="Enter a valid email address" description="We send the receipt here">
          <Input defaultValue="john@" />
        </Field>
        <Field label="Notes" maxLength={200} description="Controlled value: the counter follows it">
          <TextArea value={value} onChange={setValue} rows={3} />
        </Field>
        <Field label="Notes" maxLength={200} isInvalid errorMessage="Error message" description="Description">
          <Input defaultValue="All three lines" />
        </Field>
      </div>
    );
  },
};

/** State is set on Field and passed to the field. */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Field label="Disabled" isDisabled description="Description">
        <Input defaultValue="Value" />
      </Field>
      <Field label="Read-only" isReadOnly>
        <Select defaultValue="web">
          <ListBoxItem id="web">Website</ListBoxItem>
          <ListBoxItem id="ref">Referral</ListBoxItem>
        </Select>
      </Field>
      <Field label="Invalid" isInvalid isRequired errorMessage="This field is required">
        <Input placeholder="Placeholder" />
      </Field>
      <Field label="Invalid group" isInvalid errorMessage="Pick at least one">
        <CheckboxGroup>
          <Checkbox value="email">Email</Checkbox>
          <Checkbox value="sms">SMS</Checkbox>
        </CheckboxGroup>
      </Field>
    </div>
  ),
};

/** Dark theme. */
export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex flex-col gap-(--space-section-sm) bg-environment-surface-default p-(--space-xl)">
      <Field label="Email" isRequired description="Description" labelIcon={<UserIcon />}>
        <Input placeholder="Placeholder" />
      </Field>
      <Field label="Notes" labelPosition="side" maxLength={200} isInvalid errorMessage="Error message">
        <Input defaultValue="Value" />
      </Field>
    </div>
  ),
};

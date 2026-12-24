import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AddressInput } from '../AddressInput/AddressInput';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { CheckboxGroup } from '../CheckboxGroup/CheckboxGroup';
import { Input } from '../Input/Input';
import { ListBoxItem } from '../ListBox/ListBoxItem';
import { NumberField } from '../NumberField/NumberField';
import { PhoneInput } from '../PhoneInput/PhoneInput';
import { Radio } from '../Radio/Radio';
import { RadioGroup } from '../RadioGroup/RadioGroup';
import { SearchField } from '../SearchField/SearchField';
import { Select } from '../Select/Select';
import { Switch } from '../Switch/Switch';
import { TextArea } from '../TextArea/TextArea';
import { Field } from './Field';
import { LABEL_CONTROLS } from '../../docs/helpers';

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
    label: 'Phones',
    labelPosition: 'side',
    labelWidth: 'sm',
    description: 'Description',
    errorMessage: 'Error message',
    isRequired: false,
    isDisabled: false,
    isReadOnly: false,
    isInvalid: false,
    children: null,
  },
  ...LABEL_CONTROLS,
  decorators: [(Story) => <div className="w-130">{Story()}</div>],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Several fields under one label. A single field needs no Field: use its own `label`. */
export const Playground: Story = {
  render: (args) => (
    <Field {...args}>
      <PhoneInput aria-label="Main phone" />
      <PhoneInput aria-label="Second phone" defaultType="Work" />
    </Field>
  ),
};

/** Rows that are not one field: several fields, a field and a button, only a Switch, only a button. */
export const Rows: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-xs)">
      <Input label="First name" labelPosition="side" labelWidth="md" isRequired placeholder="Placeholder" />
      <Field label="Phone" labelPosition="side" labelWidth="md">
        <PhoneInput />
        <div>
          <Button size="sm">Add phone</Button>
        </div>
      </Field>
      <Field label="Visit window" labelPosition="side" labelWidth="md" isRequired description="Local time of the customer">
        <Input aria-label="From" placeholder="From" />
        <Input aria-label="To" placeholder="To" />
      </Field>
      <Field label="Billing address" labelPosition="side" labelWidth="md">
        <Switch defaultSelected>Same as service address</Switch>
      </Field>
      <Field label="Active" labelPosition="side" labelWidth="md">
        <Switch />
      </Field>
      <Field label="Payment" labelPosition="side" labelWidth="md">
        <div>
          <Button size="sm">Add card</Button>
        </div>
      </Field>
    </div>
  ),
};

/** Fields inside may have their own labels; state set on Field reaches them. */
export const NestedLabels: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Field label="Contact" labelPosition="side" labelWidth="md">
        <Input label="First name" isRequired placeholder="Placeholder" />
        <Input label="Last name" placeholder="Placeholder" />
      </Field>
      <Field label="Contact (disabled)" labelPosition="side" labelWidth="md" isDisabled>
        <Input label="First name" placeholder="Placeholder" />
        <Checkbox>Primary contact</Checkbox>
        <Switch>Send updates</Switch>
      </Field>
      <Field label="Contact (invalid)" labelPosition="side" labelWidth="md" isInvalid errorMessage="Enter a first or last name">
        <Input aria-label="First name" placeholder="First name" />
        <Input aria-label="Last name" placeholder="Last name" />
      </Field>
    </div>
  ),
};

/** Figma Field: label above. Every field with its own `label`. */
export const Top: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Input label="First name" isRequired placeholder="Placeholder" />
      <Select label="Source" placeholder="Select">
        <ListBoxItem id="web">Website</ListBoxItem>
        <ListBoxItem id="ref">Referral</ListBoxItem>
      </Select>
      <SearchField label="Customer" placeholder="Search" />
      <NumberField label="Technicians" placeholder="0" minValue={0} />
      <TextArea label="Notes" maxLength={200} placeholder="Placeholder" rows={3} />
      <AddressInput label="Service address" />
      <PhoneInput label="Phone" />
      <CheckboxGroup label="Notify by" defaultValue={['email']}>
        <Checkbox value="email">Email</Checkbox>
        <Checkbox value="sms">SMS</Checkbox>
      </CheckboxGroup>
      <RadioGroup label="Billing" defaultValue="monthly">
        <Radio value="monthly">Monthly</Radio>
        <Radio value="yearly">Yearly</Radio>
      </RadioGroup>
    </div>
  ),
};

/** Figma FieldInline: label column on the left, one width per form so rows line up. */
export const Side: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-xs)">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((w) => (
        <Input key={w} label={`labelWidth="${w}"`} labelPosition="side" labelWidth={w} placeholder="Placeholder" />
      ))}
      <TextArea label="Notes" labelPosition="side" labelWidth="md" description="Visible to the technician" maxLength={200} placeholder="Placeholder" rows={3} />
    </div>
  ),
};

/** Figma _field-label: icon, required marker, "?" with a tooltip, trailing slot. */
export const LabelParts: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Input label="Assigned to" labelIcon={<UserIcon />} placeholder="Placeholder" />
      <Input label="Email" isRequired placeholder="Placeholder" />
      <Input label="Reminder text" isRequired info="Sent to the customer a day before the visit" placeholder="Placeholder" />
      <Input label="Gate code" labelPosition="side" labelWidth="md" info="Only the technician sees it" placeholder="Placeholder" />
      <Input
        label="Tags"
        labelTrailing={
          <Button size="sm" variant="default-subtle">
            Manage
          </Button>
        }
        placeholder="Placeholder"
      />
      <Input label="Open jobs" labelPosition="side" labelIcon={<UserIcon />} isRequired labelTrailing={<Badge>3</Badge>} labelWidth="lg" placeholder="Placeholder" />
    </div>
  ),
};

/** Figma _field-helper: counter, description, error (shown only while invalid). */
export const Helper: Story = {
  render: function Render() {
    const [value, setValue] = useState('Gate code 4512');
    return (
      <div className="flex flex-col gap-(--space-section-sm)">
        <Input label="Description" description="Shown on the invoice" placeholder="Placeholder" />
        <Input label="Email" isInvalid errorMessage="Enter a valid email address" description="We send the receipt here" defaultValue="john@" />
        <TextArea label="Notes" maxLength={200} description="Controlled value: the counter follows it" value={value} onChange={setValue} rows={3} />
        <Input label="Notes" maxLength={200} isInvalid errorMessage="Error message" description="Description" defaultValue="All three lines" />
      </div>
    );
  },
};

/** The error comes and goes with the value; the input keeps focus. */
export const LiveError: Story = {
  render: function Render() {
    const [value, setValue] = useState('');
    const error = value.length > 3 ? 'Up to 3 characters' : undefined;
    return <Input label="Code" value={value} onChange={setValue} isInvalid={error != null} errorMessage={error} />;
  },
};

/** Field states with a label. */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-section-sm)">
      <Input label="Disabled" isDisabled description="Description" defaultValue="Value" />
      <Select label="Read-only" isReadOnly defaultValue="web">
        <ListBoxItem id="web">Website</ListBoxItem>
        <ListBoxItem id="ref">Referral</ListBoxItem>
      </Select>
      <Input label="Invalid" isInvalid isRequired errorMessage="This field is required" placeholder="Placeholder" />
      <CheckboxGroup label="Invalid group" isInvalid errorMessage="Pick at least one">
        <Checkbox value="email">Email</Checkbox>
        <Checkbox value="sms">SMS</Checkbox>
      </CheckboxGroup>
    </div>
  ),
};

/** Dark theme. */
export const Dark: Story = {
  render: () => (
    <div data-theme="dark" className="flex flex-col gap-(--space-section-sm) bg-environment-surface-default p-(--space-xl)">
      <Input label="Email" isRequired description="Description" labelIcon={<UserIcon />} placeholder="Placeholder" />
      <Field label="Phones" labelPosition="side" isInvalid errorMessage="Error message">
        <PhoneInput aria-label="Main phone" />
        <PhoneInput aria-label="Second phone" />
      </Field>
    </div>
  ),
};

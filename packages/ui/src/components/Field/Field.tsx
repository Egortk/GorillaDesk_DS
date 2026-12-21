import type { ReactNode } from 'react';
import { FieldShell } from './FieldShell';
import type { CountedFieldProps } from './labelProps';

export interface FieldProps extends CountedFieldProps {
  /**
   * The row content (Figma slot `input`), stacked space/md apart: several fields, a field and a button, or only a Switch
   * or a button. For one field use the field's own `label` instead.
   */
  children: ReactNode;
  /** Label text (Figma `label`). Names the whole row for screen readers. */
  label: ReactNode;
  /** Shows the required marker and makes the fields required (Figma hasRequired). */
  isRequired?: boolean;
  /** Passed to every field, Checkbox and Switch in the slot. Buttons keep their own isDisabled. */
  isDisabled?: boolean;
  isReadOnly?: boolean;
  /** Passed to every field in the slot; also shows errorMessage. */
  isInvalid?: boolean;
  /** Character limit of a text field in the slot. Shows the counter "Number of characters 0/200" (Figma hasCounter + maxCount). */
  maxLength?: number;
  className?: string;
}

/**
 * One label for a row that is not a single field: several fields, a field with a button, only a Switch or a button.
 * A single field has the same props itself: `<Input label="Email" labelPosition="side" description="…" />`.
 * State set here is passed to the fields; fields inside may have their own label or aria-label.
 */
export function Field(props: FieldProps) {
  return <FieldShell {...props} canGroup />;
}

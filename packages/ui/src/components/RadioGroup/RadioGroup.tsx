import type { ReactNode } from 'react';
import { FieldError, RadioGroup as RACRadioGroup, type RadioGroupProps as RACRadioGroupProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { FieldBoundary, useFieldProps } from '../../lib/field';
import { LabelledField } from '../Field/FieldShell';
import type { FieldLabelProps, LabelledFieldProps } from '../Field/labelProps';

export interface RadioGroupProps extends Omit<RACRadioGroupProps, 'children' | 'className' | 'style' | 'orientation'>, LabelledFieldProps {
  /** Two or more Radio elements, each with a `value` (Figma slot `group`). */
  children: ReactNode;
  /** One error for the whole group, shown under it while isInvalid. Leave errorMessage off the items. */
  errorMessage?: ReactNode;
  className?: string;
}

function RadioGroupControl(groupProps: Omit<RadioGroupProps, keyof FieldLabelProps>) {
  const { children, errorMessage, className, ...props } = useFieldProps(groupProps, ['isDisabled', 'isInvalid', 'isReadOnly', 'isRequired']);
  return (
    <FieldBoundary>
    <RACRadioGroup {...props} orientation="vertical" className={cx('flex flex-col items-start gap-(--space-md)', className)}>
      {children}
      {errorMessage != null && <FieldError className="font-ui text-body-sm font-normal text-field-helper-invalid">{errorMessage}</FieldError>}
    </RACRadioGroup>
    </FieldBoundary>
  );
}

/**
 * A vertical list of Radios; the user picks exactly one. Name the group
 * with `label`, or with aria-label when no visible label is needed.
 * isDisabled, isReadOnly and isInvalid apply to every Radio inside. Arrow keys move the selection.
 */
export function RadioGroup(props: RadioGroupProps) {
  return <LabelledField props={props} control={RadioGroupControl} ownError />;
}

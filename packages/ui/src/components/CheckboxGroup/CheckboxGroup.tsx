import type { ReactNode } from 'react';
import { CheckboxGroup as RACCheckboxGroup, FieldError, type CheckboxGroupProps as RACCheckboxGroupProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { FieldBoundary, useFieldProps } from '../../lib/field';
import { LabelledField } from '../Field/FieldShell';
import type { FieldLabelProps, LabelledFieldProps } from '../Field/labelProps';

export interface CheckboxGroupProps extends Omit<RACCheckboxGroupProps, 'children' | 'className' | 'style'>, LabelledFieldProps {
  /** Two or more Checkbox elements, each with a `value` (Figma slot `group`). */
  children: ReactNode;
  /** One error for the whole group, shown under it while isInvalid. Leave errorMessage off the items. */
  errorMessage?: ReactNode;
  className?: string;
}

function CheckboxGroupControl(groupProps: Omit<CheckboxGroupProps, keyof FieldLabelProps>) {
  const { children, errorMessage, className, ...props } = useFieldProps(groupProps, ['isDisabled', 'isInvalid', 'isReadOnly', 'isRequired']);
  return (
    <FieldBoundary>
    <RACCheckboxGroup {...props} className={cx('flex flex-col items-start gap-(--space-md)', className)}>
      {children}
      {errorMessage != null && <FieldError className="font-ui text-body-sm font-normal text-field-helper-invalid">{errorMessage}</FieldError>}
    </RACCheckboxGroup>
    </FieldBoundary>
  );
}

/**
 * A vertical list of related Checkboxes; the user can pick several. Name the group
 * with `label`, or with aria-label when no visible label is needed.
 * isDisabled, isReadOnly and isInvalid apply to every Checkbox inside.
 */
export function CheckboxGroup(props: CheckboxGroupProps) {
  return <LabelledField props={props} control={CheckboxGroupControl} ownError />;
}

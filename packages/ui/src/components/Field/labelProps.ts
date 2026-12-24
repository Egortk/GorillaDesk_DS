import type { ReactNode } from 'react';

export type FieldLabelPosition = 'top' | 'side';
export type FieldLabelWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Label and hint: the same props on every field and on Field. */
export interface FieldLabelProps {
  /** Label text (Figma `label`). Without it the field has no label row: pass aria-label. */
  label?: ReactNode;
  /** top = Figma Field (label above), side = Figma FieldInline (label column on the left). */
  labelPosition?: FieldLabelPosition;
  /** Width of the side label column (Figma `size` on FieldInline): 128 / 140 / 160 / 180 / 200 px. Use one width per form. */
  labelWidth?: FieldLabelWidth;
  /** 24 px icon before the label (Figma hasIcon + icon). */
  labelIcon?: ReactNode;
  /** Short hint behind a "?" after the label, shown on hover, focus or press (Figma hasTooltip). Needs `label`. */
  info?: ReactNode;
  /** Any element at the end of the label row: menu, segmented control, toggle, badge (Figma hasTrailing + trailing). */
  labelTrailing?: ReactNode;
  /** Muted text under the field (Figma hasDescription + description). */
  description?: ReactNode;
}

/** Label, hint and error of a field that can be invalid. */
export interface LabelledFieldProps extends FieldLabelProps {
  /** Error under the field, shown only while the field is invalid (Figma hasError + errorMessage). */
  errorMessage?: ReactNode;
}

/** Text fields: with a label (or description), maxLength also shows the counter "Number of characters 0/200". */
export interface CountedFieldProps extends LabelledFieldProps {
  /** Text before the count (Figma counterLabel). */
  counterLabel?: ReactNode;
}

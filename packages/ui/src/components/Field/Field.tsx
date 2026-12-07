import { useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { FieldContext, type FieldContextValue } from '../../lib/field';
import { ICON_SLOT } from '../../lib/styles';

export type FieldLabelPosition = 'top' | 'side';
export type FieldLabelWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface FieldProps {
  /**
   * The field (Figma slot `input`): Input, TextArea, Select, SearchField, CheckboxGroup, RadioGroup, AddressInput,
   * PhoneInput, or several elements stacked space/md apart. Every field in the slot is named by the label and gets the state.
   */
  children: ReactNode;
  /** Label text (Figma `label`). */
  label: ReactNode;
  /** top = Figma Field (label above), side = Figma FieldInline (label column on the left). */
  labelPosition?: FieldLabelPosition;
  /** Width of the side label column (Figma `size` on FieldInline): 128 / 140 / 160 / 180 / 200 px. Use one width per form. */
  labelWidth?: FieldLabelWidth;
  /** 24 px icon before the label (Figma hasIcon + icon). */
  labelIcon?: ReactNode;
  /** Any element at the end of the label row: menu, segmented control, toggle, badge (Figma hasTrailing + trailing). */
  labelTrailing?: ReactNode;
  /** Shows the required marker and makes the field required (Figma hasRequired). */
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  /** Passed to the field; also shows errorMessage. */
  isInvalid?: boolean;
  /** Muted text under the field (Figma hasDescription + description). */
  description?: ReactNode;
  /** Error under the field, shown only while isInvalid (Figma hasError + errorMessage). */
  errorMessage?: ReactNode;
  /** Character limit of a text field. Shows the counter "Number of characters 0/200" (Figma hasCounter + maxCount). */
  maxLength?: number;
  /** Text before the count. */
  counterLabel?: ReactNode;
  className?: string;
}

/** Figma field/label-width/* via the label column. Class names written out in full so Tailwind can find them. */
const LABEL_WIDTH: Record<FieldLabelWidth, string> = {
  xs: 'w-(--field-label-width-xs)',
  sm: 'w-(--field-label-width-sm)',
  md: 'w-(--field-label-width-md)',
  lg: 'w-(--field-label-width-lg)',
  xl: 'w-(--field-label-width-xl)',
};

const HELPER_TEXT = 'font-ui text-body-sm font-normal';

/** Focuses the field when the label is clicked, like a native <label for>. */
function focusField(content: HTMLElement | null) {
  (
    content?.querySelector<HTMLElement>('input:not([type="hidden"]):not([tabindex="-1"]), textarea') ??
    content?.querySelector<HTMLElement>('button:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])')
  )?.focus();
}

/**
 * Internal (Figma `_field-label`): icon, label, required marker, trailing slot. No states: the field shows them.
 * The label text does not wrap and the marker follows it (decisions 2026-12-07).
 */
function FieldLabel({
  id,
  position,
  labelWidth,
  icon,
  trailing,
  isRequired,
  onPress,
  children,
}: {
  id: string;
  position: FieldLabelPosition;
  labelWidth: FieldLabelWidth;
  icon?: ReactNode;
  trailing?: ReactNode;
  isRequired?: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  const side = position === 'side';
  return (
    <div
      className={cx(
        'flex items-center gap-(--space-md)',
        side ? cx('h-control-height-md shrink-0', LABEL_WIDTH[labelWidth]) : 'min-h-control-height-sm pb-(--space-xs)',
      )}
    >
      {icon != null && <span aria-hidden className={ICON_SLOT}>{icon}</span>}
      {/* Gap label → marker as in Figma: top space/2xs, side space/xs. */}
      <div className={cx('flex h-control-height-sm min-w-0 flex-1 items-center', side ? 'gap-(--space-xs)' : 'gap-(--space-2xs)')}>
        <span id={id} onClick={onPress} className="cursor-default font-ui text-label-md whitespace-nowrap text-field-label-default">
          {children}
        </span>
        {/* Screen readers get "required" from the field (isRequired). */}
        {isRequired && <span aria-hidden className="font-ui text-body-md font-normal text-field-required-default">*</span>}
      </div>
      {trailing != null && <div className="flex shrink-0 items-center">{trailing}</div>}
    </div>
  );
}

/** Internal (Figma `_field-helper`): counter, description and error under the field. Static: no states. */
function FieldHelper({
  descriptionId,
  errorId,
  description,
  error,
  count,
  maxLength,
  counterLabel,
}: {
  descriptionId: string;
  errorId: string;
  description?: ReactNode;
  error?: ReactNode;
  count: number;
  maxLength?: number;
  counterLabel: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-(--space-xs) pt-(--space-sm)">
      {maxLength != null && (
        <div className={cx('flex items-center gap-(--space-xs)', HELPER_TEXT)}>
          <span className="text-field-helper-default">{counterLabel}</span>
          <span className="tabular-nums">
            <span className="text-field-helper-default">{count}/</span>
            <span className="text-field-helper-limit">{maxLength}</span>
          </span>
        </div>
      )}
      {description != null && (
        <div id={descriptionId} className={cx('w-full', HELPER_TEXT, 'text-field-helper-default')}>
          {description}
        </div>
      )}
      {error != null && (
        <div id={errorId} className={cx('w-full', HELPER_TEXT, 'text-field-helper-invalid')}>
          {error}
        </div>
      )}
    </div>
  );
}

/** Reads the length of the first text field inside, so the counter follows typing and controlled values. */
function useCharacterCount(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const read = () => {
    const el = ref.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>('input:not([type="hidden"]):not([tabindex="-1"]), textarea');
    setCount(el ? el.value.length : 0);
  };
  useLayoutEffect(() => {
    if (enabled) read();
  });
  return { ref, count, onInput: enabled ? (_: FormEvent) => read() : undefined };
}

/**
 * Label, field and helper text around any field. One component for both Figma wrappers:
 * labelPosition="top" is Figma Field, labelPosition="side" is Figma FieldInline.
 * State (isDisabled, isReadOnly, isInvalid, isRequired) is set here and passed to the field.
 */
export function Field({
  children,
  label,
  labelPosition = 'top',
  labelWidth = 'sm',
  labelIcon,
  labelTrailing,
  isRequired,
  isDisabled,
  isReadOnly,
  isInvalid,
  description,
  errorMessage,
  maxLength,
  counterLabel = 'Number of characters',
  className,
}: FieldProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const error = isInvalid ? errorMessage : undefined;
  const { ref, count, onInput } = useCharacterCount(maxLength != null);

  const context: FieldContextValue = {
    labelId,
    describedBy: cx(description != null && descriptionId, error != null && errorId) || undefined,
    isDisabled,
    isReadOnly,
    isInvalid,
    isRequired,
    maxLength,
  };
  const hasHelper = maxLength != null || description != null || error != null;
  const side = labelPosition === 'side';

  return (
    <div className={cx('flex w-full', side ? 'items-start' : 'flex-col', className)}>
      <FieldLabel
        id={labelId}
        position={labelPosition}
        labelWidth={labelWidth}
        icon={labelIcon}
        trailing={labelTrailing}
        isRequired={isRequired}
        onPress={() => focusField(ref.current)}
      >
        {label}
      </FieldLabel>
      <div className={cx('flex flex-col', side && 'min-w-0 flex-1')}>
        <div ref={ref} onInput={onInput} className="flex flex-col gap-(--space-md)">
          <FieldContext.Provider value={context}>{children}</FieldContext.Provider>
        </div>
        {hasHelper && (
          <FieldHelper
            descriptionId={descriptionId}
            errorId={errorId}
            description={description}
            error={error}
            count={count}
            maxLength={maxLength}
            counterLabel={counterLabel}
          />
        )}
      </div>
    </div>
  );
}

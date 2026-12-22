import { Children, useContext, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type FormEvent, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { FieldContext, type FieldContextValue } from '../../lib/field';
import { ICON_SLOT } from '../../lib/styles';
import { InfoTip } from '../Tooltip/InfoTip';
import type { CountedFieldProps, FieldLabelPosition, FieldLabelWidth } from './labelProps';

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
 * Internal (Figma `_field-label`): icon, label, required marker, "?" with a tooltip, trailing slot. No states: the field shows them.
 * The label text does not wrap and the marker follows it (decisions 2026-12-07).
 */
function FieldLabel({
  id,
  position,
  labelWidth,
  icon,
  info,
  trailing,
  isRequired,
  onPress,
  children,
}: {
  id: string;
  position: FieldLabelPosition;
  labelWidth: FieldLabelWidth;
  icon?: ReactNode;
  info?: ReactNode;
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
        {info != null && <InfoTip labelId={id}>{info}</InfoTip>}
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

interface FieldShellProps extends CountedFieldProps {
  children: ReactNode;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  maxLength?: number;
  className?: string;
  /** Field only: name the slot as a group when it is not exactly one field. */
  canGroup?: boolean;
}

/**
 * Label row, slot and helper text (Figma Field / FieldInline). Not exported from the package: Field renders it around
 * a slot, and every field component renders it around itself when it gets `label` (see LabelledField).
 */
export function FieldShell({
  children,
  label,
  labelPosition = 'top',
  labelWidth = 'sm',
  labelIcon,
  info,
  labelTrailing,
  isRequired,
  description,
  errorMessage,
  maxLength,
  counterLabel = 'Number of characters',
  className,
  canGroup = false,
  ...state
}: FieldShellProps) {
  // A field with its own label inside a Field (several fields in one row) still gets the state set on that Field.
  const outer = useContext(FieldContext);
  const isDisabled = state.isDisabled ?? outer?.isDisabled;
  const isReadOnly = state.isReadOnly ?? outer?.isReadOnly;
  const isInvalid = state.isInvalid ?? outer?.isInvalid;

  const id = useId();
  const labelId = label != null ? `${id}-label` : undefined;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const error = isInvalid ? errorMessage : undefined;
  const { ref, count, onInput } = useCharacterCount(maxLength != null);

  // Fields in the slot register themselves; buttons and controls with their own text do not.
  const [fieldCount, setFieldCount] = useState(0);
  const register = useMemo(
    () => () => {
      setFieldCount((n) => n + 1);
      return () => setFieldCount((n) => n - 1);
    },
    [],
  );
  const oneField = fieldCount === 1;
  const isGroup = canGroup && (!oneField || Children.toArray(children).length > 1);
  const describedBy = cx(description != null && descriptionId, error != null && errorId) || undefined;

  const context: FieldContextValue = {
    labelId,
    describedBy: isGroup && !oneField ? undefined : describedBy,
    isGroup,
    register,
    isDisabled,
    isReadOnly,
    isInvalid,
    isRequired: isRequired ?? outer?.isRequired,
    maxLength,
  };
  const hasHelper = maxLength != null || description != null || error != null;
  const side = labelPosition === 'side';

  return (
    <div className={cx('flex w-full', side ? 'items-start' : 'flex-col', className)}>
      {label != null && (
        <FieldLabel
          id={labelId!}
          position={labelPosition}
          labelWidth={labelWidth}
          icon={labelIcon}
          info={info}
          trailing={labelTrailing}
          isRequired={isRequired}
          onPress={() => focusField(ref.current)}
        >
          {label}
        </FieldLabel>
      )}
      <div className={cx('flex flex-col', side && 'min-w-0 flex-1')}>
        <div
          ref={ref}
          onInput={onInput}
          role={isGroup ? 'group' : undefined}
          aria-labelledby={isGroup ? labelId : undefined}
          aria-describedby={isGroup && !oneField ? describedBy : undefined}
          // side: a Switch or small button is lower than a field; centre it on the label row.
          className={cx('flex flex-col gap-(--space-md)', side && 'min-h-control-height-md justify-center')}
        >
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

interface LabelledProps extends CountedFieldProps {
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  maxLength?: number;
  className?: string;
}

/**
 * Gives a field component its own label: with `label`, `description` or `errorMessage` the control is wrapped in
 * FieldShell and `className` goes to the wrapper; without them the control renders alone, as in tables and groups.
 * Checks that the prop is passed, not its value: an errorMessage that appears later must not remount the input.
 */
export function LabelledField({
  props,
  control: Control,
  isInvalid = props.isInvalid,
  ownError = false,
}: {
  props: LabelledProps;
  // The control takes the component's own props, which differ per field.
  control: ComponentType<any>;
  /** For fields whose invalid state is not `isInvalid` (AddressInput). */
  isInvalid?: boolean;
  /** The control shows errorMessage itself when there is no label or description (CheckboxGroup, RadioGroup). */
  ownError?: boolean;
}) {
  const { label, labelPosition, labelWidth, labelIcon, info, labelTrailing, description, errorMessage, counterLabel, ...control } = props;
  const labelled = 'label' in props || 'description' in props || (!ownError && 'errorMessage' in props);
  if (!labelled) return <Control {...control} {...(ownError && { errorMessage })} />;

  const { className, ...rest } = control;
  const { isRequired, isDisabled, isReadOnly, maxLength } = rest;
  return (
    <FieldShell
      {...{ label, labelPosition, labelWidth, labelIcon, info, labelTrailing, description, errorMessage, counterLabel }}
      {...{ isRequired, isDisabled, isReadOnly, isInvalid, maxLength, className }}
    >
      <Control {...rest} />
    </FieldShell>
  );
}

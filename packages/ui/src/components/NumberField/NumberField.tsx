import { useContext, useRef, type ReactNode, type RefObject } from 'react';
import {
  Button as RACButton,
  Group,
  Input as RACInput,
  NumberField as RACNumberField,
  NumberFieldStateContext,
  type NumberFieldProps as RACNumberFieldProps,
} from 'react-aria-components';
import { cx } from '../../lib/cx';
import { FieldBoundary, useFieldProps } from '../../lib/field';
import { LabelledField } from '../Field/FieldShell';
import type { LabelledFieldProps } from '../Field/labelProps';
import { FIELD_FOCUS_RING, FIELD_FRAME, FIELD_ROOT, FIELD_TEXT, fieldShape, type FieldMode } from '../../lib/input';
import { ICON_SLOT } from '../../lib/styles';
import { BUTTON_BASE, buttonLook } from '../Button/buttonStyles';
import { Addon } from '../Input/Input';

export interface NumberFieldProps extends Omit<RACNumberFieldProps, 'children' | 'className' | 'style'>, LabelledFieldProps {
  /** Shown while the field is empty (Figma hasPlaceholder + placeholder). */
  placeholder?: string;
  /** Fixed text before the value, e.g. "$" (Figma hasStartAddon). */
  startAddon?: ReactNode;
  /** Fixed text after the value, e.g. "hrs" (Figma hasEndAddon). */
  endAddon?: ReactNode;
  className?: string;
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 11C16.5523 11 17 11.4477 17 12C17 12.5523 16.5523 13 16 13H8C7.44772 13 7 12.5523 7 12C7 11.4477 7.44772 11 8 11H16Z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 4C12.5523 4 13 4.44772 13 5V11H19C19.5523 11 20 11.4477 20 12C20 12.5523 19.5523 13 19 13H13V19C13 19.5523 12.5523 20 12 20C11.4477 20 11 19.5523 11 19V13H5C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11H11V5C11 4.44772 11.4477 4 12 4Z" />
    </svg>
  );
}

const STEP_LOOK = buttonLook('default');

/**
 * − / + button (Figma `_button-group-item` + IconButton default md). Built on the IconButton classes instead of the
 * IconButton component so React Aria's localized "Decrease" / "Increase" labels reach it through the slot.
 * No corners or shadow of its own: the field clips the corners and its border is drawn above the button's.
 */
function StepButton({ slot, isDisabled, children }: { slot: 'decrement' | 'increment'; isDisabled?: boolean; children: ReactNode }) {
  return (
    <RACButton slot={slot} isDisabled={isDisabled} className={cx(BUTTON_BASE, 'size-control-height-md justify-center', STEP_LOOK.root)}>
      <span aria-hidden className={cx(ICON_SLOT, STEP_LOOK.icon)}>
        {children}
      </span>
    </RACButton>
  );
}

/** Minus is off while the field is empty (as in Figma), on top of React Aria's own limits (minValue, readonly, disabled). */
function useIsEmpty() {
  const state = useContext(NumberFieldStateContext);
  return !state || state.inputValue === '';
}

/**
 * The <input>, as wide as its text: the value (and the addons, if any) stay centred together, as in Figma.
 * An invisible copy of the text sets the width; the input sits on top of it in the same grid cell.
 */
function ValueInput({ placeholder, mode, inputRef }: { placeholder?: string; mode: FieldMode; inputRef: RefObject<HTMLInputElement | null> }) {
  const state = useContext(NumberFieldStateContext);
  const text = state?.inputValue || placeholder || ' ';
  const type = 'col-start-1 row-start-1 font-ui text-body-md font-normal';
  return (
    <span className="inline-grid min-w-0">
      <span aria-hidden className={cx(type, 'invisible overflow-hidden whitespace-pre')}>
        {text}
      </span>
      <RACInput
        ref={inputRef}
        placeholder={placeholder}
        className={cx(type, 'w-0 min-w-full bg-transparent text-center outline-none placeholder:text-input-text-placeholder', FIELD_TEXT[mode])}
      />
    </span>
  );
}

function Steppers({ placeholder, startAddon, endAddon, mode, invalid }: Pick<NumberFieldProps, 'placeholder' | 'startAddon' | 'endAddon'> & { mode: FieldMode; invalid: boolean }) {
  const empty = useIsEmpty();
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <StepButton slot="decrement" isDisabled={empty || undefined}>
        <MinusIcon />
      </StepButton>
      {/* Clicking anywhere in the middle focuses the value, like a plain input. */}
      <span
        className="flex h-full min-w-0 flex-1 cursor-text items-center justify-center px-(--input-padding-x)"
        onMouseDown={(e) => {
          if (e.target !== inputRef.current) {
            e.preventDefault();
            inputRef.current?.focus();
          }
        }}
      >
        {startAddon && <Addon position="start" variant="inline" invalid={invalid}>{startAddon}</Addon>}
        <ValueInput placeholder={placeholder} mode={mode} inputRef={inputRef} />
        {endAddon && <Addon position="end" variant="inline" invalid={invalid}>{endAddon}</Addon>}
      </span>
      <StepButton slot="increment">
        <PlusIcon />
      </StepButton>
    </>
  );
}

function NumberFieldControl(numberFieldProps: Omit<NumberFieldProps, keyof LabelledFieldProps>) {
  const { placeholder, startAddon, endAddon, className, ...props } = useFieldProps(numberFieldProps, ['isDisabled', 'isInvalid', 'isReadOnly', 'isRequired']);
  const { isDisabled, isReadOnly, isInvalid } = props;
  const mode: FieldMode = isDisabled ? 'disabled' : isReadOnly ? 'readonly' : isInvalid ? 'invalid' : 'normal';
  return (
    <FieldBoundary>
      <RACNumberField {...props} className={cx('flex w-full', className)}>
        <Group
          data-field-frame
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          className={cx(FIELD_ROOT, FIELD_FRAME[mode], FIELD_FOCUS_RING[mode], fieldShape('box', mode))}
        >
          <Steppers placeholder={placeholder} startAddon={startAddon} endAddon={endAddon} mode={mode} invalid={Boolean(isInvalid)} />
        </Group>
      </RACNumberField>
    </FieldBoundary>
  );
}

/** Field for a number, with − and + buttons that step the value. Arrow keys and the mouse wheel step it too. */
export function NumberField(props: NumberFieldProps) {
  return <LabelledField props={props} control={NumberFieldControl} />;
}

import type { ReactNode } from 'react';
import { Button, ListBoxItem, Select, SelectValue, type Key } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { SELECT_FRAME, SELECT_FRAME_OPEN, SELECT_FOCUS_RING, SELECT_ICON, SELECT_ICON_OPEN, SELECT_VALUE_TEXT, SelectArrow, type SelectMode } from '../../lib/select';
import { ICON_SLOT } from '../../lib/styles';
import { GROUP_ITEM_LAYERS } from '../InputGroup/InputGroup';
import { ListBox } from '../ListBox/ListBox';
import { BG_SELECTED, BG_UNSELECTED } from '../ListBox/ListBoxItem';
import { Popover } from '../Popover/Popover';

// Parts shared by TimeInput and DurationInput. Not exported from the package.

export const pad = (n: number) => String(n).padStart(2, '0');

/** 00–59 by the step; a current value between the steps is added. */
export function minuteOptions(step: number, current: number | null) {
  const safeStep = Math.max(1, Math.floor(step) || 1);
  const options = Array.from({ length: Math.ceil(60 / safeStep) }, (_, i) => i * safeStep);
  return current === null || options.includes(current) ? options : [...options, current].sort((a, b) => a - b);
}

/** Internal (Figma `_timeSelect` with its menu of hours or minutes): two digits, the unit and a menu of numbers. */
export function TimeSelect({
  label,
  unit,
  options,
  value,
  onChange,
  mode,
  isRequired,
  className,
}: {
  label: string;
  unit: string;
  options: number[];
  value: number | null;
  onChange: (value: number) => void;
  mode: SelectMode;
  isRequired?: boolean;
  className?: string;
}) {
  const isReadOnly = mode === 'readonly';
  return (
    <Select
      // An empty cell looks like 00; only the name tells it apart.
      aria-label={value === null ? `${label}, not selected` : label}
      value={value}
      onChange={(key: Key | null) => {
        if (key != null && !isReadOnly) onChange(Number(key));
      }}
      isDisabled={mode === 'disabled'}
      isInvalid={mode === 'invalid'}
      isRequired={isRequired}
      {...(isReadOnly && { isOpen: false, onOpenChange: () => {} })}
      className="shrink-0"
    >
      {({ isOpen }) => {
        const open = isOpen && (mode === 'normal' || mode === 'invalid') ? mode : null;
        return (
          <>
            <Button
              className={cx(
                'group relative flex h-control-height-md items-center gap-(--space-2xs) ps-(--space-md) pe-(--input-label-inset) font-ui text-body-md font-normal whitespace-nowrap outline-none inset-ring-(length:--border-width-md)',
                mode === 'disabled' ? 'cursor-default' : 'cursor-pointer',
                open ? SELECT_FRAME_OPEN[open] : cx(SELECT_FRAME[mode], SELECT_FOCUS_RING[mode]),
                className,
              )}
            >
              {/* The unit is part of the value, so the accessible name contains the visible text: "09 h Hours". */}
              <SelectValue className={cx('flex items-center gap-(--space-2xs) tabular-nums', SELECT_VALUE_TEXT[mode])}>
                <span>{pad(value ?? 0)}</span>
                <span className={mode === 'disabled' ? 'text-input-text-disabled' : 'text-input-text-placeholder'}>{unit}</span>
              </SelectValue>
              <span aria-hidden className={cx(ICON_SLOT, open ? SELECT_ICON_OPEN[open] : SELECT_ICON[mode])}>
                <SelectArrow isOpen={open !== null} />
              </span>
            </Button>
            <Popover placement="bottom start">
              <ListBox>
                {options.map((n) => (
                  // As in Figma, the chosen number is marked by its background only: a check does not fit this width.
                  <ListBoxItem
                    key={n}
                    id={n}
                    textValue={pad(n)}
                    className={({ isSelected }) =>
                      cx(
                        'flex h-control-height-md shrink-0 cursor-default items-center rounded-(--list-item-radius) px-(--list-item-padding-x) font-ui text-label-md text-interactive-neutral-transparent-text-default tabular-nums outline-none',
                        isSelected ? BG_SELECTED : BG_UNSELECTED,
                      )
                    }
                  >
                    {pad(n)}
                  </ListBoxItem>
                ))}
              </ListBox>
            </Popover>
          </>
        );
      }}
    </Select>
  );
}

/** Internal: joins the cells with InputGroup's rules, but they keep their own width instead of sharing the row. */
export function TimeGroup({
  isStatic,
  className,
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
}: {
  /** Disabled or read-only: no shadow. */
  isStatic: boolean;
  className?: string;
  children: ReactNode;
  'aria-label': string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabelledby ? undefined : ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
      className={cx(
        'isolate flex w-fit rounded-md [&>:not(template)~:not(template)]:ms-(--space-overlap-md)',
        GROUP_ITEM_LAYERS,
        !isStatic && 'shadow-interactive-default',
        className,
      )}
    >
      {children}
    </div>
  );
}

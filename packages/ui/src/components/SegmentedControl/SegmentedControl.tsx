import { createContext, useContext, type ReactNode } from 'react';
import { SelectionIndicator, ToggleButton, ToggleButtonGroup, type ToggleButtonGroupProps, type ToggleButtonProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { useFieldProps } from '../../lib/field';
import { BORDER, ICON_SLOT } from '../../lib/styles';

export type SegmentedControlSize = 'md' | 'sm';
export type SegmentedControlItemVariant = 'default' | 'danger';

export interface SegmentedControlProps
  extends Omit<ToggleButtonGroupProps, 'children' | 'className' | 'style' | 'selectionMode' | 'disallowEmptySelection' | 'selectedKeys' | 'defaultSelectedKeys' | 'onSelectionChange' | 'orientation'> {
  /** Two or more SegmentedControlItem, with SegmentedControlDivider where options need to be set apart (Figma slot `items`). */
  children: ReactNode;
  /** Value of the selected item (controlled). Pass value or defaultValue: one option is always selected. */
  value?: string;
  /** Value of the item selected at first (uncontrolled). */
  defaultValue?: string;
  /** Called with the value of the newly selected item. */
  onChange?: (value: string) => void;
  /** md = 32 px high, sm = 24 px high. Applies to every item and divider. */
  size?: SegmentedControlSize;
  /** Takes the full width of its container; items share it equally. */
  isFullWidth?: boolean;
  className?: string;
}

export interface SegmentedControlItemProps extends Omit<ToggleButtonProps, 'children' | 'className' | 'style' | 'id' | 'value' | 'isSelected' | 'defaultSelected' | 'onChange'> {
  /** Identifies the item in the control's value. */
  value: string;
  /** Label (Figma hasLabel + label). Without it, pass aria-label. */
  children?: ReactNode;
  /** Icon before the label (Figma hasLeadIcon + leadIcon). 24 px, coloured with currentColor. */
  leadIcon?: ReactNode;
  /** A Badge after the label (Figma hasBadge). */
  badge?: ReactNode;
  /** danger: for the option that turns the setting off as a whole. Red only while selected. */
  variant?: SegmentedControlItemVariant;
  className?: string;
}

const SegmentedControlContext = createContext<{ size: SegmentedControlSize; isFullWidth: boolean }>({ size: 'md', isFullWidth: false });

const HEIGHT: Record<SegmentedControlSize, string> = { md: 'h-control-height-md', sm: 'h-control-height-sm' };
const BODY_SIZE: Record<SegmentedControlSize, { body: string; label: string }> = {
  md: { body: 'px-(--space-2xs) text-label-md', label: 'px-(--space-sm)' },
  sm: { body: 'text-label-sm', label: 'px-(--space-xs)' },
};

const TRACK = cx(
  'bg-interactive-subsidiary-subtle-bg-default data-disabled:bg-interactive-subsidiary-subtle-bg-disabled',
  BORDER,
  'inset-ring-interactive-subsidiary-solid-border-default data-disabled:inset-ring-interactive-subsidiary-solid-border-disabled',
  'shadow-interactive-default data-disabled:shadow-none',
);

// Prefixes read the item root (class "group"). Same state order as Switch: hover only while not pressed and not focused,
// press only while not focused. A selected item looks the same in every state; keyboard focus adds the ring.
const BODY_BG =
  'group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:bg-interactive-subsidiary-transparent-bg-hover group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:shadow-interactive-default group-data-pressed:not-group-data-focus-visible:bg-interactive-subsidiary-transparent-bg-active group-data-focus-visible:bg-interactive-subsidiary-transparent-bg-hover';
const LABEL =
  'text-interactive-subsidiary-transparent-text-default group-data-hovered:text-interactive-subsidiary-transparent-text-hover group-data-focus-visible:text-interactive-subsidiary-transparent-text-hover group-data-pressed:not-group-data-focus-visible:text-interactive-subsidiary-transparent-text-active group-data-disabled:text-interactive-subsidiary-transparent-text-disabled';
const ICON =
  'text-interactive-subsidiary-transparent-icon-default group-data-hovered:text-interactive-subsidiary-transparent-icon-hover group-data-focus-visible:text-interactive-subsidiary-transparent-icon-hover group-data-pressed:not-group-data-focus-visible:text-interactive-subsidiary-transparent-icon-active group-data-disabled:text-interactive-subsidiary-transparent-icon-disabled';

/** The plate under the selected item. As in Figma, a disabled one fades but keeps its shadow and text colour. */
const PLATE: Record<SegmentedControlItemVariant, string> = {
  default: 'bg-interactive-subsidiary-solid-bg-default group-data-disabled:bg-interactive-subsidiary-solid-bg-disabled',
  danger: 'bg-interactive-danger-solid-bg-default group-data-disabled:bg-interactive-danger-solid-bg-disabled',
};

/** Picks exactly one of a few short options; the choice applies at once. */
export function SegmentedControl(controlProps: SegmentedControlProps) {
  // Inside a Field: takes its label and isDisabled.
  const { children, value, defaultValue, onChange, size = 'md', isFullWidth = false, className, ...props } = useFieldProps(controlProps, ['isDisabled']);
  return (
    <SegmentedControlContext.Provider value={{ size, isFullWidth }}>
      <ToggleButtonGroup
        {...props}
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={value === undefined ? undefined : [value]}
        defaultSelectedKeys={defaultValue === undefined ? undefined : [defaultValue]}
        onSelectionChange={(keys) => {
          const [key] = keys;
          if (key !== undefined) onChange?.(String(key));
        }}
        // isolate: the plate, the content and the focus ring are layered with z-index across items.
        className={cx('isolate items-stretch rounded-lg px-(--space-3xs)', isFullWidth ? 'flex w-full' : 'inline-flex w-fit', HEIGHT[size], TRACK, className)}
      >
        {children}
      </ToggleButtonGroup>
    </SegmentedControlContext.Provider>
  );
}

/** One option of a SegmentedControl. */
export function SegmentedControlItem({ value, children, leadIcon, badge, variant = 'default', className, ...props }: SegmentedControlItemProps) {
  const { size, isFullWidth } = useContext(SegmentedControlContext);
  return (
    <ToggleButton
      {...props}
      id={value}
      className={cx(
        'group flex min-w-0 cursor-pointer px-(--space-3xs) py-(--space-2xs) outline-none select-none data-disabled:cursor-default data-selected:cursor-default',
        isFullWidth ? 'flex-1' : 'shrink-0',
        className,
      )}
    >
      {({ isSelected }) => (
        <span className={cx('relative flex min-w-0 flex-1 items-center justify-center rounded-md font-ui whitespace-nowrap', BODY_SIZE[size].body, !isSelected && BODY_BG)}>
          {/* Slides from the previously selected item; jumps when the user asks for reduced motion. */}
          <SelectionIndicator
            className={cx(
              'absolute inset-0 rounded-md shadow-interactive-default transition-[translate,width,background-color] duration-(--duration-normal) ease-standard motion-reduce:transition-none',
              PLATE[variant],
            )}
          />
          {leadIcon != null && (
            <span aria-hidden className={cx(ICON_SLOT, 'z-1', isSelected ? 'text-interactive-subsidiary-solid-icon-default' : ICON)}>
              {leadIcon}
            </span>
          )}
          {children != null && (
            <span data-segment-label className={cx('z-1 min-w-0 truncate', BODY_SIZE[size].label, isSelected ? 'text-interactive-subsidiary-solid-text-default' : LABEL)}>{children}</span>
          )}
          {badge != null && <span className="z-1 flex shrink-0 pr-(--space-xs) pl-(--space-2xs)">{badge}</span>}
          {/* Above the neighbours: the ring is wider than the gap between two items. */}
          <span aria-hidden className="pointer-events-none absolute inset-0 z-2 rounded-md group-data-focus-visible:shadow-interactive-focus" />
        </span>
      )}
    </ToggleButton>
  );
}

/** A thin line that sets options apart, for example before the option that turns the setting off. Decorative. */
export function SegmentedControlDivider({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('flex shrink-0 px-(--space-2xs) py-(--space-xs)', className)}>
      <span className="border-l-(length:--border-width-md) border-environment-border-default" />
    </span>
  );
}

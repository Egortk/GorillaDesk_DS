import { useId, type ReactNode } from 'react';
import { Switch as RACSwitch, type SwitchProps as RACSwitchProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { useFieldProps } from '../../lib/field';

export type SwitchVariant = 'default' | 'success';
export type SwitchLabelVariant = 'default' | 'colored';
export type SwitchSize = 'md' | 'sm';
export type SwitchShape = 'square' | 'pill';

// isReadOnly is left out: Figma has no read-only state for Switch yet.
export interface SwitchProps extends Omit<RACSwitchProps, 'children' | 'className' | 'style' | 'isReadOnly'> {
  /** Label (Figma hasLabel + label). Without it, pass aria-label. */
  children?: ReactNode;
  /** Muted text under the label (Figma hasDescription + description). */
  description?: ReactNode;
  /** Track colour while on: default = primary, success = green. */
  variant?: SwitchVariant;
  /** colored: the label takes the track colour while on. */
  labelVariant?: SwitchLabelVariant;
  /** md = 32 × 20 track, sm = 24 × 16 track. */
  size?: SwitchSize;
  shape?: SwitchShape;
  className?: string;
}

// Variant prefixes read the root (class "group"). Same state order as Checkbox and Radio: hover only while not pressed
// and not focused, press only while not focused; keyboard focus keeps the resting colours and adds the ring.
// Class names are written out in full (no shared prefix constants) so Tailwind can find them.

// Figma _switchControl fills.
const TRACK_OFF = 'bg-interactive-neutral-transparent-bg-default group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:bg-interactive-neutral-transparent-bg-hover group-data-pressed:not-group-data-focus-visible:bg-interactive-neutral-transparent-bg-active';
const TRACK_ON: Record<SwitchVariant, string> = {
  default: 'group-data-selected:bg-interactive-primary-solid-bg-default group-data-selected:group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:bg-interactive-primary-solid-bg-hover group-data-selected:group-data-pressed:not-group-data-focus-visible:bg-interactive-primary-solid-bg-active',
  success: 'group-data-selected:bg-interactive-success-solid-bg-default group-data-selected:group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:bg-interactive-success-solid-bg-hover group-data-selected:group-data-pressed:not-group-data-focus-visible:bg-interactive-success-solid-bg-active',
};
const TRACK_DISABLED: Record<SwitchVariant, string> = {
  default: 'bg-interactive-neutral-transparent-bg-disabled group-data-selected:bg-interactive-primary-solid-bg-disabled',
  success: 'bg-interactive-neutral-transparent-bg-disabled group-data-selected:bg-interactive-success-solid-bg-disabled',
};

// Track size: width from switch/track-width, height from control height. Knob: the next control height down.
// The knob travels track width − 2 × space/2xs − knob size.
const SIZE: Record<SwitchSize, { track: string; knob: string; travel: string; content: string; label: string }> = {
  md: {
    track: 'h-control-height-xs w-(--switch-track-width-md)',
    knob: 'size-control-height-2xs',
    travel: 'group-data-selected:translate-x-[calc(var(--switch-track-width-md)_-_2*var(--space-2xs)_-_var(--spacing-control-height-2xs))]',
    content: 'py-(--space-2xs)',
    label: 'text-label-md',
  },
  sm: {
    track: 'h-control-height-2xs w-(--switch-track-width-sm)',
    knob: 'size-control-height-3xs',
    travel: 'group-data-selected:translate-x-[calc(var(--switch-track-width-sm)_-_2*var(--space-2xs)_-_var(--spacing-control-height-3xs))]',
    content: 'py-(--space-3xs)',
    label: 'text-label-sm',
  },
};

const SHAPE: Record<SwitchShape, { track: string; knob: string }> = {
  square: { track: 'rounded-lg', knob: 'rounded-md' },
  pill: { track: 'rounded-full', knob: 'rounded-full' },
};

/** Knob shadow: interactive-default at rest and while focused, -hover on hover, none while pressed or disabled. */
const KNOB_SHADOW = 'shadow-interactive-default group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:shadow-interactive-hover group-data-pressed:not-group-data-focus-visible:shadow-none group-data-disabled:shadow-none';

const LABEL_OFF = 'text-interactive-neutral-transparent-text-default group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:text-interactive-neutral-transparent-text-hover group-data-pressed:not-group-data-focus-visible:text-interactive-neutral-transparent-text-active group-data-disabled:text-interactive-neutral-transparent-text-disabled';
/** labelVariant="colored": while on, the label takes the intent's transparent text colour. */
const LABEL_ON: Record<SwitchVariant, string> = {
  default: 'group-data-selected:text-interactive-primary-transparent-text-default group-data-selected:group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:text-interactive-primary-transparent-text-hover group-data-selected:group-data-pressed:not-group-data-focus-visible:text-interactive-primary-transparent-text-active group-data-selected:group-data-disabled:text-interactive-primary-transparent-text-disabled',
  success: 'group-data-selected:text-interactive-success-transparent-text-default group-data-selected:group-data-hovered:not-group-data-pressed:not-group-data-focus-visible:text-interactive-success-transparent-text-hover group-data-selected:group-data-pressed:not-group-data-focus-visible:text-interactive-success-transparent-text-active group-data-selected:group-data-disabled:text-interactive-success-transparent-text-disabled',
};

/**
 * Internal (Figma '_switchControl'): the track and the knob. Visual only; React Aria renders the hidden input.
 * The knob slides with motion tokens and stays put when the user asks for reduced motion.
 */
function SwitchControl({ variant, size, shape, isDisabled }: { variant: SwitchVariant; size: SwitchSize; shape: SwitchShape; isDisabled: boolean }) {
  return (
    <span
      aria-hidden
      className={cx(
        'flex shrink-0 items-center p-(--space-2xs) transition-colors duration-(--duration-fast) ease-standard',
        'group-data-focus-visible:shadow-interactive-focus',
        SIZE[size].track,
        SHAPE[shape].track,
        isDisabled ? TRACK_DISABLED[variant] : cx(TRACK_OFF, TRACK_ON[variant]),
      )}
    >
      <span
        className={cx(
          'bg-environment-surface-default transition-transform duration-(--duration-normal) ease-standard motion-reduce:transition-none',
          SIZE[size].knob,
          SHAPE[shape].knob,
          SIZE[size].travel,
          KNOB_SHADOW,
        )}
      />
    </span>
  );
}

/** Turns one setting on or off; the change applies at once. */
export function Switch(switchProps: SwitchProps) {
  // Directly inside a Field: takes isDisabled; without own text it is also named by the Field label.
  const { children, description, variant = 'default', labelVariant = 'default', size = 'md', shape = 'square', className, ...props } = useFieldProps(switchProps, ['isDisabled'], switchProps.children != null);
  const id = useId();
  const descriptionId = description != null ? `${id}-description` : undefined;
  const hasContent = children != null || description != null;
  return (
    <RACSwitch
      {...props}
      aria-describedby={cx(props['aria-describedby'], descriptionId) || undefined}
      className={cx('group inline-flex items-start gap-(--space-md) outline-none', 'cursor-pointer data-disabled:cursor-default', className)}
    >
      {({ isDisabled }) => (
        <>
          {/* Figma layout: label and description sit to the left of the track, aligned to it. */}
          {hasContent && (
            <span className={cx('flex min-w-0 flex-col items-end gap-(--space-2xs) text-right', SIZE[size].content)}>
              {children != null && (
                <span className={cx('font-ui', SIZE[size].label, LABEL_OFF, labelVariant === 'colored' && LABEL_ON[variant])}>{children}</span>
              )}
              {/* Read through aria-describedby, kept out of the accessible name. */}
              {description != null && (
                <span
                  id={descriptionId}
                  aria-hidden
                  className={cx('font-ui text-body-sm font-normal', isDisabled ? 'text-interactive-neutral-transparent-text-disabled' : 'text-content-neutral-text-muted')}
                >
                  {description}
                </span>
              )}
            </span>
          )}
          <SwitchControl variant={variant} size={size} shape={shape} isDisabled={isDisabled} />
        </>
      )}
    </RACSwitch>
  );
}

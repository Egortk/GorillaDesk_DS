import type { ReactNode } from 'react';
import {
  Tooltip as RACTooltip,
  TooltipTrigger as RACTooltipTrigger,
  type TooltipProps as RACTooltipProps,
  type TooltipTriggerComponentProps,
} from 'react-aria-components';
import { cx } from '../../lib/cx';

export type TooltipTriggerProps = TooltipTriggerComponentProps;

/**
 * Shows a Tooltip while its first child (a Button, IconButton or another focusable control) is hovered or has keyboard focus.
 * Hover waits half a second; keyboard focus shows it at once. A disabled control gets no focus and no tooltip.
 */
export function TooltipTrigger({ delay = 500, ...props }: TooltipTriggerProps) {
  return <RACTooltipTrigger {...props} delay={delay} />;
}

export interface TooltipProps extends Omit<RACTooltipProps, 'children' | 'className' | 'style'> {
  /** Plain text, a few words. No links or buttons: they cannot be reached (Figma `label`). */
  children: ReactNode;
  className?: string;
}

/**
 * A short hint for a control (Figma `Tooltip`), above it by default. Wraps at 320 px. Screen readers read it as the
 * control's description, so an icon-only button still needs its own aria-label.
 * <TooltipTrigger><IconButton aria-label="Edit" …/><Tooltip>Edit</Tooltip></TooltipTrigger>
 */
export function Tooltip({ className, offset = 4, ...props }: TooltipProps) {
  return (
    <RACTooltip
      {...props}
      offset={offset}
      className={cx(
        'z-(--z-index-tooltip) w-max max-w-(--tooltip-max-width) rounded-md bg-interactive-subsidiary-solid-bg-default px-(--space-md) py-(--space-sm) font-ui text-body-xs font-medium wrap-break-word text-interactive-subsidiary-solid-text-default shadow-container outline-none',
        className,
      )}
    />
  );
}

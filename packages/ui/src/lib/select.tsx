import { cx } from './cx';

// Look of a select trigger, shared by Select and the hours / minutes cells of TimeInput and DurationInput. Not exported from the package.

export type SelectMode = 'normal' | 'invalid' | 'readonly' | 'disabled';

// Class names are written out in full so Tailwind can find them. The trigger Button is the "group".
// Hover applies only while not focused; keyboard focus and the open list both use the focused look.
export const SELECT_FRAME: Record<SelectMode, string> = {
  normal:
    'bg-input-bg-default inset-ring-input-border-default data-hovered:not-data-focus-visible:bg-input-bg-hover data-hovered:not-data-focus-visible:inset-ring-input-border-hover data-focus-visible:bg-input-bg-focus data-focus-visible:inset-ring-input-border-focus',
  invalid:
    'bg-input-bg-invalid inset-ring-input-border-invalid data-hovered:not-data-focus-visible:bg-input-bg-invalid-hover data-hovered:not-data-focus-visible:inset-ring-input-border-invalid-hover data-focus-visible:bg-input-bg-invalid-focus data-focus-visible:inset-ring-input-border-invalid-focus',
  readonly: 'bg-input-bg-readonly inset-ring-input-border-readonly',
  disabled: 'bg-input-bg-disabled inset-ring-input-border-disabled',
};
export const SELECT_FRAME_OPEN: Record<'normal' | 'invalid', string> = {
  normal: 'bg-input-bg-focus inset-ring-input-border-focus shadow-interactive-focus',
  invalid: 'bg-input-bg-invalid-focus inset-ring-input-border-invalid-focus shadow-interactive-focus-invalid',
};
export const SELECT_FOCUS_RING: Record<SelectMode, string> = {
  normal: 'data-focus-visible:shadow-interactive-focus',
  invalid: 'data-focus-visible:shadow-interactive-focus-invalid',
  readonly: 'data-focus-visible:shadow-interactive-focus',
  disabled: '',
};
export const SELECT_ICON: Record<SelectMode, string> = {
  normal:
    'text-input-icon-default group-data-hovered:not-group-data-focus-visible:text-input-icon-hover group-data-focus-visible:text-input-icon-focus',
  invalid:
    'text-input-icon-invalid group-data-hovered:not-group-data-focus-visible:text-input-icon-invalid-hover group-data-focus-visible:text-input-icon-invalid-focus',
  readonly: 'text-input-icon-readonly',
  disabled: 'text-input-icon-disabled',
};
export const SELECT_ICON_OPEN: Record<'normal' | 'invalid', string> = { normal: 'text-input-icon-focus', invalid: 'text-input-icon-invalid-focus' };
export const SELECT_VALUE_TEXT: Record<SelectMode, string> = {
  normal: 'text-input-text-value',
  invalid: 'text-input-text-value',
  readonly: 'text-input-text-readonly',
  disabled: 'text-input-text-disabled',
};

/** Internal (Figma `_select-arrow`): chevron, down when closed and up when open. The 1.3 px stroke is icon geometry. */
export function SelectArrow({ isOpen }: { isOpen: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" className={cx('size-full', isOpen && 'rotate-180')}>
      <path d="M8.5 10.5L12 14L15.5 10.5" />
    </svg>
  );
}

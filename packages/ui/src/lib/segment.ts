// Shared by SegmentedControlItem and Tab: both have the same icon, label and badge. Prefixes read the item root (class "group").

/** Padding and text style of the item body and its label. */
export const SEGMENT_SIZE: Record<'md' | 'sm', { body: string; label: string }> = {
  md: { body: 'px-(--space-2xs) text-label-md', label: 'px-(--space-sm)' },
  sm: { body: 'text-label-sm', label: 'px-(--space-xs)' },
};

/** Label colour of an item that is not selected, by state. */
export const SEGMENT_LABEL =
  'text-interactive-subsidiary-transparent-text-default group-data-hovered:text-interactive-subsidiary-transparent-text-hover group-data-focus-visible:text-interactive-subsidiary-transparent-text-hover group-data-pressed:not-group-data-focus-visible:text-interactive-subsidiary-transparent-text-active group-data-disabled:text-interactive-subsidiary-transparent-text-disabled';

/** Icon colour of an item that is not selected, by state. */
export const SEGMENT_ICON =
  'text-interactive-subsidiary-transparent-icon-default group-data-hovered:text-interactive-subsidiary-transparent-icon-hover group-data-focus-visible:text-interactive-subsidiary-transparent-icon-hover group-data-pressed:not-group-data-focus-visible:text-interactive-subsidiary-transparent-icon-active group-data-disabled:text-interactive-subsidiary-transparent-icon-disabled';

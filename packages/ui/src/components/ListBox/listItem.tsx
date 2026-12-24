// Shared by ListBoxItem and MenuItem: the Figma rows use the same list-item tokens and the same parts
// (_leading, _list-label, trailing slot, badge). Not exported from the package.
import type { ReactNode } from 'react';
import { Text } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { ICON_SLOT } from '../../lib/styles';

/**
 * Figma `List`: padding space/xs, rows space/3xs apart. Used by ListBox and Menu.
 * The list scrolls, not the popover around it: React Aria brings the focused row into view only inside the list.
 */
export const LIST = 'flex min-h-0 flex-col gap-(--space-3xs) overflow-y-auto p-(--space-xs) outline-none';

/** ListBoxSection / MenuSection: a group of rows, optionally under a ListHeader. */
export const SECTION = 'group/section flex shrink-0 flex-col gap-(--space-3xs)';

/** The row box (Figma ListBoxItem / MenuItem frame). */
export const ROW =
  'group flex cursor-default items-center gap-(--list-item-gap) rounded-(--list-item-radius) px-(--list-item-padding-x) py-(--list-item-padding-y) outline-none';

// Hover and keyboard focus look the same in a list (Figma state=hover): focus is virtual, the row is the control.
export const BG_UNSELECTED =
  'data-hovered:not-data-pressed:bg-list-item-bg-default-hover data-focused:not-data-pressed:bg-list-item-bg-default-hover data-pressed:bg-list-item-bg-default-active';

export interface RowContentProps {
  /** A string label (Figma `_list-label` content=text), or a Tag / UserChip element. */
  children: ReactNode;
  description?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  badge?: ReactNode;
  /** Lets the row point at the badge with aria-describedby. */
  badgeId?: string;
  /** Classes for the label, the description and the leading icon (state colours differ per row kind). */
  colors: { label: string; description: string; icon: string };
  /** Rendered after the badge (MenuItem: submenu chevron). */
  end?: ReactNode;
}

/** True when the content is a plain label (Figma content=text). */
export const isTextContent = (children: ReactNode) => typeof children === 'string' || typeof children === 'number';

/** Figma `_leading` + `_list-label` + trailing slot + badge. */
export function RowContent({ children, description, leading, trailing, badge, badgeId, colors, end }: RowContentProps) {
  return (
    <>
      {leading != null && (
        <span aria-hidden className={cx(ICON_SLOT, colors.icon)}>
          {leading}
        </span>
      )}
      {isTextContent(children) ? (
        <span className="flex min-w-0 flex-1 flex-col gap-(--space-2xs) py-(--space-xs)">
          <Text slot="label" className={cx('truncate font-ui text-label-md', colors.label)}>
            {children}
          </Text>
          {description != null && (
            <Text slot="description" className={cx('font-ui text-body-sm font-normal', colors.description)}>
              {description}
            </Text>
          )}
        </span>
      ) : (
        <span className="flex min-w-0 flex-1 items-center">{children}</span>
      )}
      {trailing != null && <span className="flex shrink-0 items-center">{trailing}</span>}
      {badge != null && <span id={badgeId} className="flex h-control-height-sm shrink-0 items-center pe-(--space-xs)">{badge}</span>}
      {end}
    </>
  );
}

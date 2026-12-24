import type { ReactNode } from 'react';
import { MenuItem as RACMenuItem, type MenuItemProps as RACMenuItemProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { ICON_SLOT } from '../../lib/styles';
import { BG_UNSELECTED, isTextContent, ROW, RowContent } from '../ListBox/listItem';

export type MenuItemIntent = 'neutral' | 'danger';

export interface MenuItemProps<T> extends Omit<RACMenuItemProps<T>, 'children' | 'className' | 'style'> {
  /** A string label, or a non-interactive Tag or UserChip (then pass textValue). */
  children: ReactNode;
  /** danger: destructive actions (Delete, Remove). Figma `intent`. */
  intent?: MenuItemIntent;
  /** Muted second line under a string label. */
  description?: ReactNode;
  /** 24 px icon or a UserAvatar size="sm" before the label (Figma hasLeading). */
  leading?: ReactNode;
  /** Non-interactive content after the label: a shortcut, Lozenge, Tag (Figma hasTrailing). */
  trailing?: ReactNode;
  /** A Badge at the end of the row (Figma hasBadge). */
  badge?: ReactNode;
  className?: string;
}

// data-open: the row whose submenu is open keeps the hover background while the pointer is in the submenu.
const BG_NEUTRAL = `${BG_UNSELECTED} data-open:not-data-pressed:bg-list-item-bg-default-hover`;
const BG_DANGER =
  'data-hovered:not-data-pressed:bg-list-item-bg-danger-hover data-focused:not-data-pressed:bg-list-item-bg-danger-hover data-pressed:bg-list-item-bg-danger-active data-open:not-data-pressed:bg-list-item-bg-danger-hover';

// Text and icon colours per intent. Neutral rows keep the same text colour on hover (Figma MenuItem state=hover).
const COLORS: Record<MenuItemIntent, { label: string; icon: string; disabledLabel: string; disabledIcon: string }> = {
  neutral: {
    label: 'text-interactive-neutral-transparent-text-default',
    icon: 'text-content-neutral-icon-default',
    disabledLabel: 'text-interactive-neutral-transparent-text-disabled',
    disabledIcon: 'text-interactive-neutral-transparent-icon-disabled',
  },
  danger: {
    label: 'text-interactive-danger-transparent-text-default group-data-hovered:not-group-data-pressed:text-interactive-danger-transparent-text-hover group-data-focused:not-group-data-pressed:text-interactive-danger-transparent-text-hover group-data-pressed:text-interactive-danger-transparent-text-active',
    icon: 'text-interactive-danger-transparent-icon-default group-data-hovered:not-group-data-pressed:text-interactive-danger-transparent-icon-hover group-data-focused:not-group-data-pressed:text-interactive-danger-transparent-icon-hover group-data-pressed:text-interactive-danger-transparent-icon-active',
    disabledLabel: 'text-interactive-danger-transparent-text-disabled',
    disabledIcon: 'text-interactive-danger-transparent-icon-disabled',
  },
};

// Figma `chevrone-right` (24 × 24), shown when the item opens a submenu. Neutral in both intents, as in Figma.
const CHEVRON =
  'M10.11 5.04001C9.85621 4.78622 9.44394 4.78628 9.19009 5.04001C8.93626 5.29384 8.93627 5.70609 9.19009 5.95993L15.2301 12L9.19009 18.04C8.93626 18.2938 8.93627 18.7061 9.19009 18.9599C9.44394 19.2137 9.85621 19.2137 10.11 18.9599L16.61 12.4599C16.8637 12.2061 16.8637 11.7938 16.61 11.54L10.11 5.04001Z';

/**
 * One action in a Menu (Figma `MenuItem`). Wrap it in SubmenuTrigger to open a submenu; the chevron then shows on its own.
 */
export function MenuItem<T extends object>({
  children,
  intent = 'neutral',
  description,
  leading,
  trailing,
  badge,
  textValue,
  className,
  ...props
}: MenuItemProps<T>) {
  const c = COLORS[intent];
  return (
    <RACMenuItem
      {...props}
      textValue={textValue ?? (isTextContent(children) ? String(children) : undefined)}
      className={(rp) =>
        cx(ROW, !rp.isDisabled && (intent === 'danger' ? BG_DANGER : BG_NEUTRAL), className)
      }
    >
      {(rp) => {
        const icon = rp.isDisabled ? c.disabledIcon : c.icon;
        return (
          <RowContent
            description={description}
            leading={leading}
            trailing={trailing}
            badge={badge}
            colors={{
              label: rp.isDisabled ? c.disabledLabel : c.label,
              description: rp.isDisabled ? c.disabledLabel : 'text-content-neutral-text-muted',
              icon,
            }}
            end={
              rp.hasSubmenu && (
                <span aria-hidden className={cx(ICON_SLOT, rp.isDisabled ? 'text-interactive-neutral-transparent-icon-disabled' : 'text-content-neutral-icon-default')}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d={CHEVRON} />
                  </svg>
                </span>
              )
            }
          >
            {children}
          </RowContent>
        );
      }}
    </RACMenuItem>
  );
}

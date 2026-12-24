import { useId, type ComponentProps, type ReactNode } from 'react';
import { ListBoxItem as RACListBoxItem, type ListBoxItemProps as RACListBoxItemProps, type ListBoxItemRenderProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { CheckboxIndicator } from '../Checkbox/Checkbox';
import { BG_UNSELECTED, isTextContent, ROW, RowContent } from './listItem';

export interface ListBoxItemProps<T> extends Omit<RACListBoxItemProps<T>, 'children' | 'className' | 'style'> {
  /**
   * Option content (Figma `_list-label`): a string label (content=text), or a non-interactive Tag or UserChip
   * (content=tag | userChip). For anything but a string, pass textValue.
   */
  children: ReactNode;
  /** Muted second line under a string label (Figma hasDescription + description). */
  description?: ReactNode;
  /** 24 px icon or a UserAvatar size="sm" before the content (Figma hasLeading + `_leading`). */
  leading?: ReactNode;
  /** Non-interactive content after the label (Figma hasTrailing + trailing slot). */
  trailing?: ReactNode;
  /** A Badge at the end of the row (Figma hasBadge). */
  badge?: ReactNode;
  /**
   * Shows the selection mark: a checkbox (multiple) or a check (single). Figma hasCheckbox. false: the mark and its
   * 24 px cell are gone and only the background shows the selection. Set it the same on every row of a list.
   */
  hasCheckbox?: boolean;
  /**
   * For a row that stands for a group of other rows (multiple selection only): some of the group is selected, so the
   * checkbox shows a dash. The row itself is not selected then; keep its key out of selectedKeys.
   */
  isIndeterminate?: boolean;
  className?: string;
}

export const BG_SELECTED =
  'bg-list-item-bg-selected-default data-hovered:not-data-pressed:bg-list-item-bg-selected-hover data-focused:not-data-pressed:bg-list-item-bg-selected-hover data-pressed:bg-list-item-bg-selected-active';

const CHECK_COLOR =
  'text-interactive-primary-transparent-icon-default group-data-hovered:not-group-data-pressed:text-interactive-primary-transparent-icon-hover group-data-focused:not-group-data-pressed:text-interactive-primary-transparent-icon-hover group-data-pressed:text-interactive-primary-transparent-icon-active';

// Figma `check` icon (24 × 24), the mark of `_item-select-icon`.
const CHECK =
  'M17.0404 9.04039C17.2942 8.78655 17.7065 8.78655 17.9603 9.04039C18.2138 9.29426 18.214 9.7066 17.9603 9.96031L11.4603 16.4603C11.2066 16.714 10.7943 16.7138 10.5404 16.4603L7.04039 12.9603C6.78655 12.7065 6.78655 12.2942 7.04039 12.0404C7.29423 11.7865 7.70647 11.7865 7.96031 12.0404L11.0003 15.0804L17.0404 9.04039Z';

/** Figma `_selection`: the 24 px cell with the selection mark. Visual only; the row is the option. */
function Selection({ rp, isIndeterminate }: { rp: ListBoxItemRenderProps; isIndeterminate: boolean }) {
  if (rp.selectionMode === 'none') return null;
  return (
    <span aria-hidden className="flex size-control-height-sm shrink-0 items-center justify-center">
      {rp.selectionMode === 'multiple' ? (
        <CheckboxIndicator context="list" value={rp.isSelected ? 'checked' : isIndeterminate ? 'indeterminate' : 'unchecked'} mode={rp.isDisabled ? 'disabled' : 'normal'} />
      ) : (
        rp.isSelected && (
          <svg viewBox="0 0 24 24" fill="currentColor" className={cx('size-icon-md', rp.isDisabled ? 'text-interactive-primary-transparent-icon-disabled' : CHECK_COLOR)}>
            <path d={CHECK} />
          </svg>
        )
      )}
    </span>
  );
}

/** One option in a ListBox or in the list of a Select. */
export function ListBoxItem<T extends object>({ children, description, leading, trailing, badge, hasCheckbox = true, isIndeterminate = false, textValue, className, ...props }: ListBoxItemProps<T>) {
  const badgeId = useId();
  const hasBadge = badge != null && badge !== false;
  return (
    <RACListBoxItem
      {...props}
      {...((isIndeterminate || hasBadge) && {
        render: (row: unknown) => {
          const attrs = row as ComponentProps<'div'>;
          const Row = (props.href != null ? 'a' : 'div') as 'div';
          return (
            <Row
              {...attrs}
              // The label alone names the option; the badge is read after it.
              aria-describedby={cx(attrs['aria-describedby'], hasBadge && badgeId) || undefined}
              // aria-selected has no "mixed"; aria-checked does, and it is allowed on an option.
              aria-checked={isIndeterminate ? 'mixed' : undefined}
            />
          );
        },
      })}
      textValue={textValue ?? (isTextContent(children) ? String(children) : undefined)}
      className={(rp) => cx(ROW, rp.isDisabled ? rp.isSelected && 'bg-list-item-bg-selected-disabled' : rp.isSelected ? BG_SELECTED : BG_UNSELECTED, className)}
    >
      {(rp) => (
        <>
          {hasCheckbox && <Selection rp={rp} isIndeterminate={isIndeterminate} />}
          <RowContent
            description={description}
            leading={leading}
            trailing={trailing}
            badge={hasBadge ? badge : undefined}
            badgeId={badgeId}
            colors={{
              label: rp.isDisabled ? 'text-interactive-neutral-transparent-text-disabled' : 'text-interactive-neutral-transparent-text-default',
              description: rp.isDisabled ? 'text-interactive-neutral-transparent-text-disabled' : 'text-content-neutral-text-muted',
              icon: rp.isDisabled ? 'text-interactive-neutral-transparent-icon-disabled' : 'text-content-neutral-icon-default',
            }}
          >
            {children}
          </RowContent>
        </>
      )}
    </RACListBoxItem>
  );
}

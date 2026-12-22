import type { ReactNode } from 'react';
import { ListBoxItem } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { BG_SELECTED } from './ListBoxItem';
import { BG_UNSELECTED } from './listItem';

/**
 * Internal: a row of the small menus (hours, minutes, month, year). As in Figma, the chosen row is marked by its
 * background only: a check does not fit this width. Not exported from the package.
 */
export function PlainOption({ id, textValue, isDisabled, children }: { id: number; textValue: string; isDisabled?: boolean; children: ReactNode }) {
  return (
    <ListBoxItem
      id={id}
      textValue={textValue}
      isDisabled={isDisabled}
      className={({ isSelected }) =>
        cx(
          'flex h-control-height-md shrink-0 cursor-default items-center rounded-(--list-item-radius) px-(--list-item-padding-x) font-ui text-label-md tabular-nums outline-none',
          isDisabled
            ? 'text-interactive-neutral-transparent-text-disabled'
            : cx('text-interactive-neutral-transparent-text-default', isSelected ? BG_SELECTED : BG_UNSELECTED),
        )
      }
    >
      {children}
    </ListBoxItem>
  );
}

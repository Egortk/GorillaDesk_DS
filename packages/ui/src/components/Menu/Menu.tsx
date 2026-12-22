import {
  Menu as RACMenu,
  MenuSection as RACMenuSection,
  type MenuProps as RACMenuProps,
  type MenuSectionProps as RACMenuSectionProps,
} from 'react-aria-components';
import { cx } from '../../lib/cx';
import { LIST, SECTION } from '../ListBox/listItem';

export { MenuTrigger, SubmenuTrigger, type MenuTriggerProps, type SubmenuTriggerProps } from 'react-aria-components';

// MenuItem has no selection mark in Figma: choosing a value is a ListBox or Select.
type SelectionProps = 'selectionMode' | 'selectedKeys' | 'defaultSelectedKeys' | 'onSelectionChange' | 'disallowEmptySelection';

export interface MenuProps<T> extends Omit<RACMenuProps<T>, 'className' | 'style' | SelectionProps> {
  className?: string;
}

/**
 * A list of actions (Figma `List` with MenuItem rows). Same look as ListBox, menu role and keyboard behaviour.
 * <MenuTrigger><IconButton …/><Popover><Menu onAction={…}>…</Menu></Popover></MenuTrigger>
 */
export function Menu<T extends object>({ className, ...props }: MenuProps<T>) {
  return <RACMenu {...props} className={cx(LIST, className)} />;
}

export interface MenuSectionProps<T> extends Omit<RACMenuSectionProps<T>, 'className' | 'style' | SelectionProps> {
  className?: string;
}

/** A group of actions, usually under a ListHeader. Separate groups with ListSeparator. */
export function MenuSection<T extends object>({ className, ...props }: MenuSectionProps<T>) {
  return <RACMenuSection {...props} className={cx(SECTION, className)} />;
}

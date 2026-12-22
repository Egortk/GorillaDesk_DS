import {
  ListBox as RACListBox,
  ListBoxSection as RACListBoxSection,
  type ListBoxProps as RACListBoxProps,
  type ListBoxSectionProps as RACListBoxSectionProps,
} from 'react-aria-components';
import { cx } from '../../lib/cx';
import { LIST, SECTION } from './listItem';

export interface ListBoxProps<T> extends Omit<RACListBoxProps<T>, 'className' | 'style'> {
  className?: string;
}

/**
 * A list of options (Figma `List` with ListBoxItem rows): padding space/xs, items space/3xs apart.
 * Inside Select it comes built in. On its own, give it aria-label and a selectionMode.
 */
export function ListBox<T extends object>({ className, ...props }: ListBoxProps<T>) {
  return <RACListBox {...props} className={cx(LIST, className)} />;
}

export interface ListBoxSectionProps<T> extends Omit<RACListBoxSectionProps<T>, 'className' | 'style'> {
  className?: string;
}

/** A group of options, usually under a ListHeader. Separate groups with ListSeparator. */
export function ListBoxSection<T extends object>({ className, ...props }: ListBoxSectionProps<T>) {
  return <RACListBoxSection {...props} className={cx(SECTION, className)} />;
}

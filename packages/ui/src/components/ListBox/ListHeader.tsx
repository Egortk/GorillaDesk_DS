import type { ComponentProps } from 'react';
import { Header } from 'react-aria-components';
import { cx } from '../../lib/cx';

export interface ListHeaderProps extends Omit<ComponentProps<typeof Header>, 'className' | 'style'> {
  className?: string;
}

/**
 * Title of a group of rows (Figma `ListHeader`), inside ListBoxSection or MenuSection.
 * React Aria uses it as the group's accessible name. One line, truncates, upper case.
 * The first section of a list drops the top padding.
 */
export function ListHeader({ className, ...props }: ListHeaderProps) {
  return (
    <Header
      {...props}
      className={cx(
        'truncate px-(--list-item-padding-x) pt-(--space-lg) pb-(--space-xs) font-ui text-body-xs font-normal text-content-neutral-text-muted uppercase group-first/section:pt-0',
        className,
      )}
    />
  );
}

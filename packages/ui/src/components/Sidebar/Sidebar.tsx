import { useId, type ComponentProps, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export interface SidebarProps extends Omit<ComponentProps<'nav'>, 'children' | 'className' | 'style' | 'aria-label'> {
  /** Name of the navigation for screen readers, e.g. "Settings". */
  'aria-label': string;
  /** SidebarSection, or NavItem rows without a group (Figma slot `sections`). */
  children: ReactNode;
  className?: string;
}

export interface SidebarSectionProps {
  /** Title of the group (Figma hasSectionHeader + label). One line, truncates. */
  title?: ReactNode;
  /** NavItem rows (Figma slot `list`). */
  children: ReactNode;
  /** Line below the group. Turn it off for the last section. */
  hasSectionDivider?: boolean;
  /** Name of the group for screen readers when there is no title. */
  'aria-label'?: string;
  className?: string;
}

/** Side navigation of a page or of the app. Fills the width of its container. */
export function Sidebar({ children, className, ...props }: SidebarProps) {
  return (
    <nav {...props} className={cx('w-full', className)}>
      <ul className="flex flex-col gap-(--space-xs)">{children}</ul>
    </nav>
  );
}

/** Group of NavItem rows in a Sidebar, with an optional title and a line below. */
export function SidebarSection({ title, children, hasSectionDivider = true, 'aria-label': ariaLabel, className }: SidebarSectionProps) {
  const id = useId();
  return (
    <li className={cx('flex flex-col gap-(--space-xs)', className)}>
      {title != null && (
        <span
          id={id}
          className="truncate px-(--list-item-padding-x) pt-(--space-lg) pb-(--space-xs) font-ui text-body-xs font-normal text-content-neutral-text-muted uppercase"
        >
          {title}
        </span>
      )}
      <ul aria-labelledby={title != null ? id : undefined} aria-label={title != null ? undefined : ariaLabel} className="flex flex-col gap-(--space-xs)">
        {children}
      </ul>
      {hasSectionDivider && <div aria-hidden className="my-(--space-xs) border-t-(length:--border-width-md) border-content-neutral-border-muted" />}
    </li>
  );
}

import { cloneElement, createContext, isValidElement, useContext, useId, useLayoutEffect, useState, type ReactNode } from 'react';
import { Button, Disclosure, DisclosurePanel, Link, type LinkProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { SelectArrow } from '../../lib/select';
import { ICON_SLOT } from '../../lib/styles';
import { Badge, type BadgeProps } from '../Badge/Badge';
import { InfoTip } from '../Tooltip/InfoTip';

export interface NavItemProps extends Omit<LinkProps, 'children' | 'className' | 'style' | 'slot' | 'aria-current'> {
  /** Label. One line, truncates. */
  children: ReactNode;
  /** Page the row opens. Without it, use onPress to change the page. */
  href?: string;
  /** The row of the current page (Figma state=selected). One per Sidebar. Opens the list it is nested in. */
  isSelected?: boolean;
  /** Icon before the label (Figma hasLeadingIcon + leadingIcon). 24 px, coloured with currentColor. */
  icon?: ReactNode;
  /** Short hint behind a "?" after the label, shown on hover, focus or press (Figma hasTooltip). */
  info?: ReactNode;
  /** Non-interactive content at the end of the row (Figma hasTrailing + trailing slot). */
  trailing?: ReactNode;
  /** A Badge at the end of the row (Figma hasBadge). */
  badge?: ReactNode;
  /**
   * Nested NavItem rows (Figma expandable). The row then opens and closes them and is not a link: href, onPress and isSelected do nothing.
   * Two levels at most.
   */
  items?: ReactNode;
  /** The nested rows are open (controlled). */
  isExpanded?: boolean;
  /** The nested rows are open at first (uncontrolled). */
  defaultExpanded?: boolean;
  /** Called when the nested rows open or close. */
  onExpandedChange?: (isExpanded: boolean) => void;
  className?: string;
}

/** Set by the row that holds the nested ones: opens it, and its own parents. */
const NestedContext = createContext<{ reveal: () => void } | null>(null);

// Figma `nested-arrow` icon.
const NESTED_ARROW =
  'M11.5 3.34961C11.859 3.34961 12.1504 3.64101 12.1504 4V6.5C12.1504 7.9325 12.1513 8.94153 12.2539 9.70508C12.3541 10.4499 12.5395 10.8637 12.8379 11.1621C13.1363 11.4606 13.5501 11.646 14.2949 11.7461C15.0584 11.8487 16.0676 11.8496 17.5 11.8496H20.9297L18.04 8.95996C17.7862 8.70612 17.7862 8.29388 18.04 8.04004C18.2939 7.7862 18.7061 7.7862 18.96 8.04004L22.2529 11.333C22.4066 11.4867 22.5686 11.6478 22.6846 11.7998C22.812 11.9668 22.9434 12.1973 22.9434 12.5C22.9434 12.8027 22.812 13.0332 22.6846 13.2002C22.5686 13.3522 22.4066 13.5133 22.2529 13.667L18.96 16.96C18.7061 17.2138 18.2939 17.2138 18.04 16.96C17.7862 16.7061 17.7862 16.2939 18.04 16.04L20.9297 13.1504H17.5C16.1043 13.1504 14.9914 13.1512 14.1211 13.0342C13.2323 12.9146 12.4991 12.6612 11.9189 12.0811C11.3388 11.5009 11.0854 10.7677 10.9658 9.87891C10.8488 9.00859 10.8496 7.89584 10.8496 6.5V4C10.8496 3.64101 11.141 3.34961 11.5 3.34961Z';

type Look = 'default' | 'selected' | 'disabled';

// The control holds only the icon and the label. Its ::before covers the whole row: it is the click area, the background and
// the focus ring. Trailing content and badge are siblings: they describe the link and stay out of its name.
const CONTROL =
  "group flex min-w-0 items-center gap-(--list-item-gap) text-start outline-none before:absolute before:inset-0 before:-z-1 before:rounded-(--list-item-radius) before:content-['']";
// Hover only while not pressed and not focused, press only while not focused (as in SegmentedControl).
const CONTROL_LOOK: Record<Look, string> = {
  default:
    'cursor-pointer data-hovered:not-data-pressed:not-data-focus-visible:before:bg-interactive-subsidiary-transparent-bg-hover data-pressed:not-data-focus-visible:before:bg-interactive-subsidiary-transparent-bg-active data-focus-visible:before:bg-interactive-subsidiary-transparent-bg-default data-focus-visible:before:shadow-interactive-focus',
  selected:
    'cursor-pointer before:bg-interactive-subsidiary-solid-bg-default data-hovered:not-data-pressed:not-data-focus-visible:before:bg-interactive-subsidiary-solid-bg-hover data-pressed:not-data-focus-visible:before:bg-interactive-subsidiary-solid-bg-active data-focus-visible:before:shadow-interactive-focus',
  disabled: 'cursor-default',
};
const ICON: Record<Look, string> = {
  default:
    'text-interactive-subsidiary-transparent-icon-default group-data-hovered:text-interactive-subsidiary-transparent-icon-hover group-data-focus-visible:text-interactive-subsidiary-transparent-icon-hover group-data-pressed:not-group-data-focus-visible:text-interactive-subsidiary-transparent-icon-active',
  selected: 'text-interactive-subsidiary-solid-icon-default',
  disabled: 'text-interactive-subsidiary-transparent-icon-disabled',
};
const LABEL: Record<Look, string> = {
  default:
    'text-interactive-neutral-transparent-text-default group-data-hovered:text-interactive-neutral-transparent-text-hover group-data-focus-visible:text-interactive-neutral-transparent-text-hover group-data-pressed:not-group-data-focus-visible:text-interactive-neutral-transparent-text-active',
  selected: 'text-interactive-subsidiary-solid-text-default',
  disabled: 'text-interactive-neutral-transparent-text-disabled',
};

/** A row of a Sidebar: a link to a page, or, with `items`, a row that opens and closes nested ones. */
export function NavItem({
  children,
  isSelected = false,
  icon,
  info,
  trailing,
  badge,
  items,
  isExpanded,
  defaultExpanded = false,
  onExpandedChange,
  isDisabled,
  className,
  ...props
}: NavItemProps) {
  const parent = useContext(NestedContext);
  const id = useId();
  const [innerExpanded, setInnerExpanded] = useState(defaultExpanded);
  const expandable = items != null;
  const expanded = isExpanded ?? innerExpanded;
  const current = isSelected && !expandable;

  const setExpanded = (next: boolean) => {
    if (next === expanded) return;
    setInnerExpanded(next);
    onExpandedChange?.(next);
  };
  const reveal = () => {
    setExpanded(true);
    parent?.reveal();
  };

  // The current page must be visible in the menu. Runs only when the row becomes the current one, so the user can close the list again.
  useLayoutEffect(() => {
    if (current) parent?.reveal();
  }, [current]);

  const look: Look = isDisabled ? 'disabled' : current ? 'selected' : 'default';
  const control = cx(CONTROL, info == null && 'flex-1', CONTROL_LOOK[look]);
  const describedBy = cx(trailing != null && `${id}-trailing`, badge != null && `${id}-badge`) || undefined;

  const content = (
    <>
      {icon != null && (
        <span aria-hidden className={cx(ICON_SLOT, ICON[look])}>
          {icon}
        </span>
      )}
      <span id={`${id}-label`} className={cx('min-w-0 truncate ps-(--space-xs) font-ui text-label-md', LABEL[look])}>
        {children}
      </span>
    </>
  );

  const link = expandable ? (
    <Button slot="trigger" aria-describedby={describedBy} className={control}>
      {content}
    </Button>
  ) : (
    <Link {...props} isDisabled={isDisabled} aria-current={current ? 'page' : undefined} aria-describedby={describedBy} className={control}>
      {content}
    </Link>
  );

  const row = (
    <div className="flex gap-(--space-xs)">
      {parent && (
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="my-(--space-xs) size-icon-md shrink-0 text-content-subsidiary-icon-faint">
          <path d={NESTED_ARROW} />
        </svg>
      )}
      <div
        className={cx(
          'relative isolate flex h-control-height-md min-w-0 flex-1 items-center gap-(--list-item-gap) rounded-(--list-item-radius) px-(--list-item-padding-x) py-(--list-item-padding-y)',
          className,
        )}
      >
        {info == null ? (
          link
        ) : (
          // The "?" follows the label and is a button of its own. The wrapper lets clicks through to the row area of the link.
          <span className="pointer-events-none flex min-w-0 flex-1 items-center gap-(--space-sm) [&>*]:pointer-events-auto">
            {link}
            <InfoTip labelId={`${id}-label`} look="solid" isMuted={isDisabled}>
              {info}
            </InfoTip>
          </span>
        )}
        {trailing != null && (
          <span id={`${id}-trailing`} className="pointer-events-none flex shrink-0 items-center">
            {trailing}
          </span>
        )}
        {badge != null && (
          <span id={`${id}-badge`} className="pointer-events-none flex h-control-height-sm shrink-0 items-center pe-(--space-xs)">
            {/* Figma: the badge of a disabled row is subtle. */}
            {isDisabled && isValidElement<BadgeProps>(badge) && badge.type === Badge ? cloneElement(badge, { intent: 'neutral', emphasis: 'subtle' }) : badge}
          </span>
        )}
        {expandable && (
          <span
            aria-hidden
            className={cx(
              'pointer-events-none flex size-icon-md shrink-0',
              isDisabled ? 'text-interactive-subsidiary-subtle-icon-disabled' : 'text-content-neutral-icon-default',
            )}
          >
            <SelectArrow isOpen={expanded} />
          </span>
        )}
      </div>
    </div>
  );

  if (!expandable) return <li>{row}</li>;
  return (
    <li>
      <Disclosure isExpanded={expanded} onExpandedChange={setExpanded} isDisabled={isDisabled}>
        {row}
        <DisclosurePanel aria-labelledby={`${id}-label`}>
          <NestedContext.Provider value={{ reveal }}>
            <ul className="flex flex-col gap-(--space-xs) pt-(--space-xs)">{items}</ul>
          </NestedContext.Provider>
        </DisclosurePanel>
      </Disclosure>
    </li>
  );
}

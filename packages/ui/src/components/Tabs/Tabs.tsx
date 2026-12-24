import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from 'react';
import {
  SelectionIndicator,
  Tab as RACTab,
  TabList as RACTabList,
  TabPanel as RACTabPanel,
  Tabs as RACTabs,
  type TabListProps as RACTabListProps,
  type TabPanelProps as RACTabPanelProps,
  type TabProps as RACTabProps,
  type TabsProps as RACTabsProps,
} from 'react-aria-components';
import { cx } from '../../lib/cx';
import { SEGMENT_ICON, SEGMENT_LABEL, SEGMENT_SIZE } from '../../lib/segment';
import { ICON_SLOT } from '../../lib/styles';

export type TabsSize = 'md' | 'sm';

export interface TabsProps extends Omit<RACTabsProps, 'children' | 'className' | 'style' | 'selectedKey' | 'defaultSelectedKey' | 'onSelectionChange' | 'orientation'> {
  /** A TabList and a TabPanel for each tab. */
  children: ReactNode;
  /** Value of the selected tab (controlled). */
  value?: string;
  /** Value of the tab selected at first (uncontrolled). Without it the first tab is selected. */
  defaultValue?: string;
  /** Called with the value of the newly selected tab. */
  onChange?: (value: string) => void;
  /** Tab height: md = 32 px, sm = 24 px, plus 2 px for the line. */
  size?: TabsSize;
  /** The tabs share the width equally. Without it each tab is as wide as its content, and the row scrolls when it does not fit. */
  isFullWidth?: boolean;
  className?: string;
}

export interface TabListProps extends Omit<RACTabListProps<object>, 'children' | 'className' | 'style' | 'items' | 'dependencies' | 'render'> {
  /** Two or more Tab (Figma slot `items`). */
  children: ReactNode;
  /** Names the row for screen readers, e.g. "Schedule panel". */
  'aria-label'?: string;
  className?: string;
}

export interface TabProps extends Omit<RACTabProps, 'children' | 'className' | 'style' | 'id' | 'render'> {
  /** Identifies the tab; the TabPanel with the same value is its content. */
  value: string;
  /** Label (Figma hasLabel + label). Without it, pass aria-label. */
  children?: ReactNode;
  /** Icon before the label (Figma hasLeadIcon + leadIcon). 24 px, coloured with currentColor. */
  leadIcon?: ReactNode;
  /** A Badge after the label (Figma hasBadge). */
  badge?: ReactNode;
  className?: string;
}

export interface TabPanelProps extends Omit<RACTabPanelProps, 'children' | 'className' | 'style' | 'id' | 'render'> {
  /** Value of the Tab that shows this panel. */
  value: string;
  /** Rendered only while its tab is selected (shouldForceMount keeps it in the page). */
  children: ReactNode;
  className?: string;
}

const TabsContext = createContext<{ size: TabsSize; isFullWidth: boolean }>({ size: 'md', isFullWidth: false });

const HEIGHT: Record<TabsSize, string> = { md: 'h-control-height-md', sm: 'h-control-height-sm' };

// Same state order as SegmentedControl. The selected tab has no hover or press look.
const BODY_BG =
  'group-data-hovered:not-group-data-selected:not-group-data-pressed:not-group-data-focus-visible:bg-interactive-subsidiary-transparent-bg-hover group-data-pressed:not-group-data-selected:not-group-data-focus-visible:bg-interactive-subsidiary-transparent-bg-active group-data-focus-visible:bg-interactive-subsidiary-transparent-bg-hover';

/** Switches between sections of content in one place. For another view of the same data use SegmentedControl; for pages, Sidebar. */
export function Tabs({ children, value, defaultValue, onChange, size = 'md', isFullWidth = false, className, ...props }: TabsProps) {
  return (
    <TabsContext.Provider value={{ size, isFullWidth }}>
      <RACTabs
        {...props}
        selectedKey={value}
        defaultSelectedKey={defaultValue}
        onSelectionChange={(key) => onChange?.(String(key))}
        className={cx('flex w-full min-w-0 flex-col', className)}
      >
        {children}
      </RACTabs>
    </TabsContext.Provider>
  );
}

/** The row of tabs with a thin line under it, across the full width. */
export function TabList({ children, className, ...props }: TabListProps) {
  return (
    <div className={cx('relative isolate w-full min-w-0', className)}>
      <span aria-hidden className="absolute inset-x-0 bottom-0 -z-1 border-b-(length:--border-width-md) border-environment-border-default" />
      {/* Scrolls sideways when the tabs do not fit. The padding (taken back by the margin, except
          the space/2xs for the selected line) leaves room for the focus ring. */}
      <RACTabList
        {...props}
        className="-mx-(--space-xs) -mt-(--space-xs) -mb-(--space-2xs) flex scroll-px-(--space-xs) gap-(--space-xs) overflow-x-auto px-(--space-xs) pt-(--space-xs) pb-(--space-xs) [scrollbar-width:none]"
      >
        {children}
      </RACTabList>
    </div>
  );
}

/** Mounted in the selected tab: scrolls the row (never the page) so that the whole tab is visible, also when the row first appears. */
function KeepInView() {
  // Its own element: a ref on the tab itself is not set yet when this effect first runs.
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const tab = ref.current?.closest('[role=tab]');
    const list = tab?.closest('[role=tablist]');
    if (!tab || !list) return;
    const box = tab.getBoundingClientRect();
    const view = list.getBoundingClientRect();
    const room = parseFloat(getComputedStyle(list).paddingLeft);
    if (box.left < view.left + room) list.scrollLeft += box.left - view.left - room;
    else if (box.right > view.right - room) list.scrollLeft += box.right - view.right + room;
  }, []);
  return <span ref={ref} hidden />;
}

/** One tab of a TabList. */
export function Tab({ value, children, leadIcon, badge, className, ...props }: TabProps) {
  const { size, isFullWidth } = useContext(TabsContext);
  return (
    <RACTab
      {...props}
      id={value}
      className={cx(
        'group relative flex cursor-pointer outline-none select-none data-disabled:cursor-default data-selected:cursor-default',
        isFullWidth ? 'min-w-0 flex-1' : 'shrink-0',
        HEIGHT[size],
        className,
      )}
    >
      {({ isSelected }) => (
        <>
          {isSelected && <KeepInView />}
          <span
            className={cx(
              'flex min-w-0 flex-1 items-center justify-center font-ui whitespace-nowrap group-data-focus-visible:shadow-interactive-focus',
              SEGMENT_SIZE[size].body,
              BODY_BG,
            )}
          >
            {leadIcon != null && (
              <span
                aria-hidden
                className={cx(
                  ICON_SLOT,
                  isSelected
                    ? 'text-interactive-subsidiary-transparent-icon-selected group-data-disabled:text-interactive-subsidiary-transparent-icon-disabled'
                    : SEGMENT_ICON,
                )}
              >
                {leadIcon}
              </span>
            )}
            {children != null && (
              <span
                className={cx(
                  'min-w-0 truncate',
                  SEGMENT_SIZE[size].label,
                  isSelected
                    ? 'text-interactive-subsidiary-transparent-text-selected group-data-disabled:text-interactive-subsidiary-transparent-text-disabled'
                    : SEGMENT_LABEL,
                )}
              >
                {children}
              </span>
            )}
            {badge != null && <span className="flex shrink-0 pr-(--space-xs) pl-(--space-2xs)">{badge}</span>}
          </span>
          {/* Slides from the previously selected tab; jumps when the user asks for reduced motion. */}
          <SelectionIndicator className="absolute inset-x-0 top-full h-(--border-width-lg) bg-interactive-subsidiary-solid-bg-default transition-[translate,width] duration-(--duration-normal) ease-standard group-data-disabled:bg-interactive-subsidiary-solid-bg-disabled motion-reduce:transition-none" />
        </>
      )}
    </RACTab>
  );
}

/** Content of one tab. Has no padding of its own. */
export function TabPanel({ value, children, className, ...props }: TabPanelProps) {
  return (
    <RACTabPanel {...props} id={value} className={cx('min-w-0 rounded-md outline-none data-focus-visible:shadow-interactive-focus data-inert:hidden', className)}>
      {children}
    </RACTabPanel>
  );
}

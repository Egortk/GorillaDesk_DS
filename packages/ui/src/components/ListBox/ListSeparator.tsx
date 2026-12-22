import { useContext, type ComponentProps } from 'react';
import { ListStateContext, Separator, type SeparatorProps } from 'react-aria-components';
import { cx } from '../../lib/cx';

export interface ListSeparatorProps extends Omit<SeparatorProps, 'className' | 'style' | 'elementType' | 'orientation' | 'render'> {
  className?: string;
}

// A listbox may hold only options and groups, so there the line is decoration. In a menu it stays a separator.
function Line(props: ComponentProps<'hr'>) {
  const isInListBox = useContext(ListStateContext) != null;
  return <hr {...props} role={isInListBox ? 'presentation' : undefined} />;
}

/**
 * Line between groups of rows (Figma `ListSeparator`) in a ListBox or Menu.
 * Runs edge to edge of the Popover: it overhangs the list padding (space/xs) on both sides.
 */
export function ListSeparator({ className, ...props }: ListSeparatorProps) {
  return (
    <Separator
      {...props}
      render={(line) => <Line {...(line as ComponentProps<'hr'>)} />}
      className={cx(
        '-mx-(--space-xs) my-(--space-xs) h-0 shrink-0 border-0 border-t-(length:--border-width-md) border-solid border-content-neutral-border-muted',
        className,
      )}
    />
  );
}

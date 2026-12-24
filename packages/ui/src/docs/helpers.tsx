// Story-only helpers. Not exported from the package.
import { useLayoutEffect, useRef, type ReactNode } from 'react';

export type ForcedState = 'default' | 'hover' | 'active' | 'focused';

/** The data attributes React Aria sets for each interaction state. */
const ATTRS: Record<ForcedState, string[]> = {
  default: [],
  hover: ['data-hovered'],
  active: ['data-hovered', 'data-pressed'],
  focused: ['data-focus-visible', 'data-focus-within'],
};

/**
 * Shows an interaction state statically (for review and Chromatic) by setting React Aria's data attributes
 * on the component root. Hover, press and focus are not props (CLAUDE.md rule 8), so stories force them this way.
 */
export function Force({ state, target = ':scope > *', children }: { state: ForcedState; target?: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    // Collection components (ListBox) render and re-mount their items over the first frames: keep applying for a while.
    let frame = 0;
    let tries = 0;
    const apply = () => {
      const el = ref.current?.querySelector(target);
      if (el) for (const attr of ATTRS[state]) el.setAttribute(attr, 'true');
      if (tries++ < 30) frame = requestAnimationFrame(apply);
    };
    apply();
    return () => cancelAnimationFrame(frame);
  });
  return (
    <span ref={ref} className="contents">
      {children}
    </span>
  );
}

/** Labelled grid: one row per `rows` item, one column per `cols` item. */
export function Matrix<R extends string, C extends string>({
  rows,
  cols,
  render,
}: {
  rows: readonly R[];
  cols: readonly C[];
  render: (row: R, col: C) => ReactNode;
}) {
  return (
    <table className="border-separate border-spacing-(--space-lg) text-left">
      <thead>
        <tr>
          <td />
          {cols.map((c) => (
            <th key={c} className="text-body-xs font-normal text-content-neutral-text-muted">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r}>
            <th className="pr-(--space-lg) text-body-xs font-normal whitespace-nowrap text-content-neutral-text-muted">{r}</th>
            {cols.map((c) => (
              <td key={c} className="align-middle">
                {render(r, c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Icons from the Figma icon library, used in stories only (the package has no icon set yet).
export const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 4C12.5523 4 13 4.44772 13 5V11H19C19.5523 11 20 11.4477 20 12C20 12.5523 19.5523 13 19 13H13V19C13 19.5523 12.5523 20 12 20C11.4477 20 11 19.5523 11 19V13H5C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11H11V5C11 4.44772 11.4477 4 12 4Z" />
  </svg>
);

export const MoreVerticalIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 15.7002C12.718 15.7002 13.2998 16.282 13.2998 17C13.2998 17.718 12.718 18.2998 12 18.2998C11.282 18.2998 10.7002 17.718 10.7002 17C10.7002 16.282 11.282 15.7002 12 15.7002ZM12 10.7002C12.718 10.7002 13.2998 11.282 13.2998 12C13.2998 12.718 12.718 13.2998 12 13.2998C11.282 13.2998 10.7002 12.718 10.7002 12C10.7002 11.282 11.282 10.7002 12 10.7002ZM12 5.7002C12.718 5.7002 13.2998 6.28203 13.2998 7C13.2998 7.71797 12.718 8.2998 12 8.2998C11.282 8.2998 10.7002 7.71797 10.7002 7C10.7002 6.28203 11.282 5.7002 12 5.7002Z" />
  </svg>
);

export const AccountIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3.84973C13.1561 3.84973 14.0639 3.84933 14.792 3.91125C15.5281 3.97387 16.1404 4.10447 16.6924 4.39954C17.5031 4.833 18.1671 5.49702 18.6006 6.30774C18.8956 6.85975 19.0263 7.47204 19.0889 8.20813C19.1508 8.93616 19.1504 9.84407 19.1504 11.0001V13.0001C19.1504 14.1562 19.1508 15.0641 19.0889 15.7921C19.0262 16.5282 18.8956 17.1405 18.6006 17.6925C18.1671 18.5032 17.5031 19.1673 16.6924 19.6007C16.1404 19.8958 15.5281 20.0264 14.792 20.089C14.064 20.1509 13.1561 20.1505 12 20.1505C10.8439 20.1505 9.93605 20.1509 9.20801 20.089C8.4719 20.0264 7.85964 19.8958 7.30762 19.6007C6.49691 19.1673 5.83288 18.5032 5.39941 17.6925C5.10436 17.1405 4.97375 16.5282 4.91113 15.7921C4.84921 15.0641 4.84961 14.1562 4.84961 13.0001V11.0001C4.84961 9.84408 4.84922 8.93615 4.91113 8.20813C4.97374 7.47205 5.10439 6.85974 5.39941 6.30774C5.83286 5.49702 6.49691 4.833 7.30762 4.39954C7.85964 4.10447 8.47189 3.97387 9.20801 3.91125C9.93605 3.84933 10.8439 3.84973 12 3.84973ZM12 5.15051C10.8216 5.15051 9.97851 5.15101 9.31836 5.20715C8.66627 5.26262 8.2525 5.36877 7.9209 5.54602C7.33666 5.85834 6.85821 6.33677 6.5459 6.92102C6.36868 7.25261 6.26249 7.66645 6.20703 8.31848C6.1509 8.97861 6.15039 9.82178 6.15039 11.0001V13.0001C6.15039 14.1785 6.15089 15.0216 6.20703 15.6818C6.2625 16.3338 6.36866 16.7476 6.5459 17.0792C6.85822 17.6635 7.33666 18.1419 7.9209 18.4542C8.2525 18.6315 8.66629 18.7376 9.31836 18.7931C9.97851 18.8492 10.8216 18.8497 12 18.8497C13.1784 18.8497 14.0215 18.8492 14.6816 18.7931C15.3337 18.7376 15.7475 18.6315 16.0791 18.4542C16.6633 18.1419 17.1418 17.6634 17.4541 17.0792C17.6313 16.7476 17.7375 16.3338 17.793 15.6818C17.8491 15.0216 17.8496 14.1785 17.8496 13.0001V11.0001C17.8496 9.82178 17.8491 8.97861 17.793 8.31848C17.7375 7.66644 17.6313 7.25261 17.4541 6.92102C17.1418 6.33676 16.6634 5.85834 16.0791 5.54602C15.7475 5.36877 15.3337 5.26262 14.6816 5.20715C14.0215 5.15101 13.1784 5.15051 12 5.15051ZM12.5 15.8497C12.859 15.8497 13.1504 16.1411 13.1504 16.5001C13.1503 16.8591 12.8589 17.1505 12.5 17.1505H8.5C8.14106 17.1505 7.84968 16.859 7.84961 16.5001C7.84961 16.1411 8.14102 15.8497 8.5 15.8497H12.5ZM15.5 12.8497C15.859 12.8497 16.1504 13.1411 16.1504 13.5001C16.1503 13.8591 15.8589 14.1505 15.5 14.1505H8.5C8.14106 14.1505 7.84968 13.859 7.84961 13.5001C7.84961 13.1411 8.14102 12.8497 8.5 12.8497H15.5ZM10 6.84973C11.1874 6.84973 12.1504 7.81271 12.1504 9.00012C12.1503 10.1875 11.1874 11.1505 10 11.1505C8.81264 11.1505 7.84968 10.1875 7.84961 9.00012C7.84961 7.81271 8.81259 6.84974 10 6.84973ZM10 8.15051C9.53057 8.15052 9.15039 8.53069 9.15039 9.00012C9.15046 9.4695 9.53061 9.84972 10 9.84973C10.4694 9.84973 10.8495 9.46951 10.8496 9.00012C10.8496 8.53068 10.4694 8.15051 10 8.15051Z" />
  </svg>
);

/** argTypes entry: pick an icon by name in Controls. */
export const iconControl = {
  options: ['none', 'plus', 'more-vertical', 'account'],
  mapping: { none: undefined, plus: <PlusIcon />, 'more-vertical': <MoreVerticalIcon />, account: <AccountIcon /> },
  control: { type: 'select' },
} as const;

/** Controls of the "With label" story: the label props every field has. */
export const LABEL_CONTROLS = {
  argTypes: {
    labelPosition: { control: 'inline-radio', options: ['top', 'side'] },
    labelWidth: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
  },
  parameters: {
    layout: 'padded',
    controls: { include: ['label', 'labelPosition', 'labelWidth', 'info', 'description', 'errorMessage', 'maxLength', 'isRequired', 'isDisabled', 'isReadOnly', 'isInvalid'] },
  },
} as const;

export const LABEL_ARGS = { 'aria-label': undefined, label: 'Field label', labelPosition: 'top', labelWidth: 'sm', description: 'Description', isRequired: false } as const;

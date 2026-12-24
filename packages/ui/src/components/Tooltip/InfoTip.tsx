import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { SHADOW_FOCUS } from '../../lib/styles';
import { Tooltip, TooltipTrigger } from './Tooltip';

// Figma icon `tooltip` variant=outline (24 × 24), used by _field-label.
const OUTLINE =
  'M9.60059 0.0117188C10.6482 0.0633819 11.6812 0.295013 12.6523 0.697266C13.7621 1.15709 14.7707 1.83127 15.6201 2.68066C16.4694 3.5301 17.1438 4.5387 17.6035 5.64844C18.0632 6.7584 18.3008 7.949 18.3008 9.15039C18.3007 10.3518 18.0633 11.5424 17.6035 12.6523C17.1437 13.7622 16.4696 14.7706 15.6201 15.6201C14.7706 16.4696 13.7622 17.1437 12.6523 17.6035C11.5424 18.0633 10.3518 18.3007 9.15039 18.3008C7.949 18.3008 6.75841 18.0632 5.64844 17.6035C4.5387 17.1438 3.5301 16.4694 2.68066 15.6201C1.83128 14.7707 1.15709 13.7621 0.697266 12.6523C0.237498 11.5424 6.43477e-05 10.3518 0 9.15039C5.96001e-07 7.94889 0.237504 6.75849 0.697266 5.64844C1.15709 4.5385 1.83114 3.5302 2.68066 2.68066C3.5302 1.83113 4.5385 1.15709 5.64844 0.697266C6.7585 0.237496 7.94888 -0.000976586 9.15039 -0.000976562L9.60059 0.0117188ZM9.15039 1.30078C8.1197 1.30078 7.09874 1.5031 6.14648 1.89746C5.19408 2.29196 4.32855 2.87067 3.59961 3.59961C2.87068 4.32855 2.29196 5.19409 1.89746 6.14648C1.50311 7.09873 1.30078 8.11972 1.30078 9.15039C1.30085 10.181 1.50311 11.2021 1.89746 12.1543C2.29195 13.1065 2.87082 13.9724 3.59961 14.7012C4.32845 15.4299 5.19429 16.0089 6.14648 16.4033C7.09864 16.7976 8.11983 17 9.15039 17C10.181 16.9999 11.2021 16.7977 12.1543 16.4033C13.1066 16.0088 13.9723 15.43 14.7012 14.7012C15.43 13.9723 16.0088 13.1066 16.4033 12.1543C16.7977 11.2021 16.9999 10.181 17 9.15039C17 8.11983 16.7976 7.09864 16.4033 6.14648C16.0089 5.19428 15.4299 4.32845 14.7012 3.59961C13.9724 2.87081 13.1065 2.29196 12.1543 1.89746C11.2021 1.5031 10.181 1.30084 9.15039 1.30078ZM9.04297 11.8271C9.2729 11.8271 9.47212 11.9108 9.63965 12.0781C9.81001 12.2428 9.89542 12.442 9.89551 12.6748C9.89551 12.831 9.85588 12.9748 9.77637 13.1055C9.69971 13.2332 9.59745 13.3354 9.46973 13.4121C9.34189 13.4888 9.19922 13.5273 9.04297 13.5273C8.8102 13.5272 8.60989 13.4449 8.44238 13.2803C8.27483 13.1127 8.19141 12.9106 8.19141 12.6748C8.19149 12.442 8.27486 12.2428 8.44238 12.0781C8.60986 11.9107 8.81026 11.8273 9.04297 11.8271ZM9.26074 4.59961C9.78337 4.59961 10.2408 4.6976 10.6328 4.89355C11.0249 5.08674 11.329 5.35858 11.5449 5.70801C11.7635 6.05445 11.873 6.45907 11.873 6.92188C11.873 7.24006 11.8231 7.52752 11.7236 7.7832C11.6242 8.03599 11.4825 8.26211 11.2979 8.46094C11.1161 8.65977 10.8972 8.83587 10.6416 8.98926C10.4002 9.1398 10.2043 9.29611 10.0537 9.45801C9.90598 9.61994 9.79767 9.81161 9.72949 10.0332C9.66133 10.2548 9.62483 10.5288 9.61914 10.8555L9.61914 10.9365L8.40039 10.9365L8.40039 10.8555C8.40608 10.3271 8.45819 9.90623 8.55762 9.59375C8.65985 9.28153 8.80485 9.02901 8.99219 8.83594C9.17967 8.64277 9.40575 8.4667 9.66992 8.30762C9.84029 8.19972 9.99357 8.07875 10.1299 7.94531C10.2662 7.81179 10.3746 7.65767 10.4541 7.48438C10.5335 7.3112 10.5732 7.11923 10.5732 6.90918C10.5732 6.65649 10.5138 6.4375 10.3945 6.25293C10.2752 6.06834 10.1158 5.92656 9.91699 5.82715C9.72097 5.72488 9.50221 5.67383 9.26074 5.67383C9.04207 5.67383 8.83356 5.7197 8.63477 5.81055C8.4359 5.90146 8.27033 6.04315 8.13965 6.23633C8.00906 6.42664 7.93394 6.67261 7.91406 6.97363L6.61914 6.97363C6.63903 6.46227 6.7682 6.03001 7.00684 5.67773C7.24535 5.32293 7.56044 5.0548 7.95215 4.87305C8.34703 4.69123 8.78347 4.59961 9.26074 4.59961Z';

// Glyph of the Figma icon `tooltip` in NavItem: a filled 16 px circle with "?".
const SOLID = [
  'M2.7498 0C1.25497 0 0 1.02065 0 2.74718C0 3.1614 0.335786 3.49718 0.75 3.49718C1.16421 3.49718 1.5 3.1614 1.5 2.74718C1.5 1.92533 2.02298 1.5 2.7498 1.5C3.70241 1.5 4 1.70666 4 2.74718C4 3.16394 3.92748 3.24982 3.41334 3.53722L3.3838 3.55374L3.2211 3.64782C2.38202 4.15056 1.9998 4.67998 1.9998 5.74718C1.9998 6.1614 2.33559 6.49718 2.7498 6.49718C3.16402 6.49718 3.4998 6.1614 3.4998 5.74718C3.4998 5.26585 3.58795 5.15824 4.11601 4.86289L4.14526 4.84654L4.31509 4.74841C5.1339 4.25812 5.5 3.76121 5.5 2.74718C5.5 0.736973 4.43874 0 2.7498 0Z',
  'M2.75 7.74718C2.19772 7.74718 1.75 8.1949 1.75 8.74718C1.75 9.29947 2.19772 9.74718 2.75 9.74718C3.30228 9.74718 3.75 9.29947 3.75 8.74718C3.75 8.1949 3.30228 7.74718 2.75 7.74718Z',
];

export interface InfoTipProps {
  /** The hint. */
  children: ReactNode;
  /** Id of the text the hint belongs to: the button is read as "More information, <label>". */
  labelId: string;
  /** outline = next to a field label (24 px), solid = in a NavItem (16 px). */
  look?: 'outline' | 'solid';
  /** The row is disabled: a paler icon. The hint still works, it may say why. */
  isMuted?: boolean;
  className?: string;
}

/**
 * Internal: the "?" next to a label (Figma hasTooltip), the `info` prop of the fields and NavItem.
 * Shows at once on hover: the icon has no other purpose. A press shows it too, so it works on touch screens.
 */
export function InfoTip({ children, labelId, look = 'outline', isMuted = false, className }: InfoTipProps) {
  const [isOpen, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const id = `${labelId}-info`;

  // Opened by touch there is no pointer to leave and maybe no blur: a press anywhere else closes it.
  useEffect(() => {
    if (!isOpen) return;
    const close = (event: PointerEvent) => {
      if (!button.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close, true);
    return () => document.removeEventListener('pointerdown', close, true);
  }, [isOpen]);

  return (
    <TooltipTrigger delay={0} shouldCloseOnPress={false} isOpen={isOpen} onOpenChange={setOpen}>
      <Button
        ref={button}
        slot={null}
        id={id}
        aria-label="More information"
        aria-labelledby={`${id} ${labelId}`}
        onPress={() => setOpen(true)}
        className={cx(
          'flex shrink-0 cursor-help items-center justify-center rounded-full outline-none',
          SHADOW_FOCUS,
          look === 'outline'
            ? 'size-icon-md text-content-neutral-icon-default'
            : // The click area is 24 px, the circle 16 px.
              cx(
                "relative size-icon-xs text-environment-surface-default before:absolute before:-inset-(--space-xs) before:content-['']",
                isMuted ? 'bg-content-neutral-bg-muted' : 'bg-content-neutral-icon-default',
              ),
          className,
        )}
      >
        {look === 'outline' ? (
          <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-full">
            <path transform="translate(2.85 2.85)" d={OUTLINE} />
          </svg>
        ) : (
          <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="size-full">
            <g transform="translate(5.25 3.253)">
              {SOLID.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </svg>
        )}
      </Button>
      <Tooltip>{children}</Tooltip>
    </TooltipTrigger>
  );
}

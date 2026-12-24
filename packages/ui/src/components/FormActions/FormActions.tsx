import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Button } from '../Button/Button';

export interface FormActionsProps {
  /** Closes the form without saving. */
  onCancel: () => void;
  cancelLabel?: ReactNode;
  /** Runs when Save is pressed. Inside a <form> leave it out: Save submits the form, so use the form's onSubmit. */
  onSave?: () => void;
  saveLabel?: ReactNode;
  /** Saving: Save shows a spinner, Cancel and Delete are disabled. */
  isPending?: boolean;
  isSaveDisabled?: boolean;
  /** Id of the form that Save submits, when the row is outside it (a dialog footer). */
  form?: string;
  /** Shows Delete at the start of the row (Figma hasDelete). Ask for confirmation before deleting. */
  onDelete?: () => void;
  deleteLabel?: ReactNode;
  /** Secondary actions or short text, after Delete (Figma slot `leading`). Disable your own buttons while saving. */
  leading?: ReactNode;
  className?: string;
}

// Figma icon `trash (delete)`.
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M6.5 7.5L6 10.5L7.5 19.5H16.5L18 10.5L17.5 7.5M8.5 7.5L9.5 4.5H14.5L15.5 7.5" />
    <path strokeLinecap="round" d="M10.5 16.417L10 10.583M13.5 16.417L14 10.5M4.5 7.5H19.5" />
  </svg>
);

/**
 * Bottom row of a form: Cancel and Save at the end, optional Delete at the start, `leading` between them. Has its own
 * background, top line and padding: place it edge to edge in a card or dialog.
 */
export function FormActions({
  onCancel,
  cancelLabel = 'Cancel',
  onSave,
  saveLabel = 'Save',
  isPending = false,
  isSaveDisabled,
  form,
  onDelete,
  deleteLabel = 'Delete',
  leading,
  className,
}: FormActionsProps) {
  return (
    <div
      className={cx(
        'flex w-full items-center gap-(--space-xs) border-t-(length:--border-width-md) border-environment-border-default bg-environment-surface-default p-(--space-xl)',
        className,
      )}
    >
      {onDelete && (
        <Button variant="danger-subtle" startIcon={<TrashIcon />} isDisabled={isPending} onPress={onDelete}>
          {deleteLabel}
        </Button>
      )}
      <div className="flex min-w-0 flex-1 items-center gap-(--space-xs) font-ui text-body-sm font-normal text-content-neutral-text-default">{leading}</div>
      <Button isDisabled={isPending} onPress={onCancel}>
        {cancelLabel}
      </Button>
      <Button type="submit" variant="primary" form={form} isPending={isPending} isDisabled={isSaveDisabled} onPress={onSave}>
        {saveLabel}
      </Button>
    </div>
  );
}

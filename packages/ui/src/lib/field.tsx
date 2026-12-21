import { createContext, useContext, useLayoutEffect, type ReactNode } from 'react';
import { cx } from './cx';

/**
 * What the label wrapper (FieldShell: a field's own `label`, or Field) passes to the fields inside it: the label and
 * helper ids and the state. Every field component reads it with useFieldProps and clears it for its own children, so
 * nested fields (the inputs inside AddressInput, a search inside a popover) do not pick it up again.
 */
export interface FieldContextValue {
  labelId?: string;
  describedBy?: string;
  /** The slot is a named group: a field with its own name keeps only that name. */
  isGroup?: boolean;
  /** Tells the wrapper that a field sits in its slot. */
  register?: () => () => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  maxLength?: number;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

type StateKey = 'isDisabled' | 'isInvalid' | 'isReadOnly' | 'isRequired' | 'maxLength';

interface AriaProps {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

/**
 * Merges the Field context into a field's props. The field's own props win; `keys` lists the states it supports.
 * aria-labelledby and aria-describedby are joined, so an own aria-label still names the field (React Aria adds it).
 * In a group (Field with several elements) a field with its own name is not named by the group label again.
 * stateOnly: for a Checkbox or Switch that has its own text; it takes the state but is not named by the label.
 */
export function useFieldProps<P extends AriaProps>(props: P, keys: readonly StateKey[], stateOnly = false): P {
  const field = useContext(FieldContext);
  const register = stateOnly ? undefined : field?.register;
  useLayoutEffect(() => register?.(), [register]);
  if (!field) return props;
  const states: Record<string, unknown> = {};
  for (const key of keys) states[key] = (props as Record<string, unknown>)[key] ?? field[key];
  if (stateOnly) return { ...props, ...states };
  const ownName = field.isGroup && (props['aria-label'] != null || props['aria-labelledby'] != null);
  return {
    ...props,
    'aria-labelledby': cx(props['aria-labelledby'], !ownName && field.labelId) || undefined,
    'aria-describedby': cx(props['aria-describedby'], field.describedBy) || undefined,
    ...states,
  };
}

/** Clears the Field context for the children of a field component. */
export function FieldBoundary({ children }: { children: ReactNode }) {
  return <FieldContext.Provider value={null}>{children}</FieldContext.Provider>;
}

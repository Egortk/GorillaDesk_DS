import { createContext, useContext, type ReactNode } from 'react';
import { cx } from './cx';

/**
 * What Field passes to the field in its slot: the label and helper ids and the state set on Field.
 * Every field component (Input, TextArea, SearchField, Select, CheckboxGroup, RadioGroup, AddressInput, PhoneInput)
 * reads it with useFieldProps and clears it for its own children, so nested fields (the inputs inside AddressInput,
 * a search inside a popover) do not pick it up again.
 */
export interface FieldContextValue {
  labelId: string;
  describedBy?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  maxLength?: number;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

type StateKey = 'isDisabled' | 'isInvalid' | 'isReadOnly' | 'isRequired' | 'maxLength';

interface AriaProps {
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

/**
 * Merges the Field context into a field's props. The field's own props win; `keys` lists the states it supports.
 * aria-labelledby and aria-describedby are joined, so an own aria-label still names the field (React Aria adds it).
 */
export function useFieldProps<P extends AriaProps>(props: P, keys: readonly StateKey[]): P {
  const field = useContext(FieldContext);
  if (!field) return props;
  const merged = {
    ...props,
    'aria-labelledby': cx(props['aria-labelledby'], field.labelId) || undefined,
    'aria-describedby': cx(props['aria-describedby'], field.describedBy) || undefined,
  };
  const states: Record<string, unknown> = {};
  for (const key of keys) states[key] = (props as Record<string, unknown>)[key] ?? field[key];
  return { ...merged, ...states } as P;
}

/** Clears the Field context for the children of a field component. */
export function FieldBoundary({ children }: { children: ReactNode }) {
  return <FieldContext.Provider value={null}>{children}</FieldContext.Provider>;
}

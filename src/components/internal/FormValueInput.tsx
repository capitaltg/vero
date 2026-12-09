import { RefObject, useEffect, useRef } from 'react';

interface FormValueInputProps {
  /** The name to submit the value under. */
  name?: string;
  /** The value to submit. An empty string means none. */
  value: string;
  /** Whether the browser should block the form until there's a value. */
  required?: boolean;
  /**
   * Makes a value that's set invalid, with this message, such as a range with no end date.
   * Only checked when `required` is set.
   */
  validationMessage?: string;
  /** The control the user fills in, such as a trigger button. */
  controlRef: RefObject<HTMLElement | null>;
}

/**
 * Submits the value of a control that isn't a native field, such as a button that opens a
 * calendar, with a form.
 *
 * Without `required` it's an `<input type="hidden">`. With `required` it's a text input the
 * browser checks, since a hidden input never is. It's laid invisibly over the control, so the
 * browser's message points at the control, and it's hidden from screen readers and the tab
 * order. When the browser focuses it to show the message, focus moves to the control. Render
 * it inside an element with `position: relative` that wraps the control.
 *
 * Internal: used by Vero's own components and not exported from the package.
 */
export const FormValueInput = ({
  name,
  value,
  required,
  validationMessage,
  controlRef,
}: FormValueInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.setCustomValidity(value ? (validationMessage ?? '') : '');
  }, [required, value, validationMessage]);

  if (!name && !required) return null;
  if (!required) return <input name={name} type="hidden" value={value} />;

  // The value comes from the control, so the no-op onChange only keeps React from warning.
  return (
    <input
      ref={inputRef}
      required
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      name={name}
      tabIndex={-1}
      value={value}
      onChange={() => {}}
      onFocus={() => controlRef.current?.focus()}
    />
  );
};

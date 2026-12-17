/**
 * Whether an event target is a field that uses keys such as the arrows, Home and End for
 * itself: a text input, textarea, select or editable content. Keyboard handlers that move
 * focus should leave these keys alone there.
 */
export function isTextField(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
}

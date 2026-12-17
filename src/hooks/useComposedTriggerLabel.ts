import * as React from 'react';
import { useEffect, useId, useState } from 'react';

export type UseComposedTriggerLabelOptions = {
  /** The trigger's `id`. Labels pointing at it with `for` are found again when it changes. */
  id?: string;
  /** A consumer's `aria-label`. Read before the value, like a label. */
  'aria-label'?: string;
  /** A consumer's `aria-labelledby`. Read before the value, with any associated labels. */
  'aria-labelledby'?: string;
};

export type UseComposedTriggerLabelReturn = {
  /** Put this `id` on the element that shows the trigger's value. */
  valueId: string;
  /** Put this `id` on a `hidden` element that renders `labelText`, when there is any. */
  labelTextId: string;
  /** Label text that has no element to reference: an `aria-label`, or a `<label>` with no `id`. */
  labelText: string | undefined;
  /** Pass to the trigger, after spreading the consumer's props. */
  'aria-labelledby': string | undefined;
};

type FoundLabels = { ids: string[]; text: string | undefined };

/**
 * Names a button-style trigger with its label and then its value, such as "Start date
 * March 14, 2024", for Combobox, MultiSelect, Autocomplete and the date pickers.
 *
 * A `<label for>` becomes a `<button>`'s whole accessible name and replaces its text, so the
 * value shown in the trigger isn't read. A `<div role="button">` (MultiSelect) can't be named
 * by a `<label for>` at all. This hook returns an `aria-labelledby` that lists, in order:
 *
 * 1. the consumer's `aria-labelledby` ids, without the trigger's own id or the value's id,
 *    so the older advice to pass `aria-labelledby="start-label start"` doesn't read the value
 *    twice;
 * 2. the ids of the `<label>`s pointing at the trigger, found after mount;
 * 3. `labelTextId`, when there's an `aria-label` or a `<label>` with no `id`. Their text is
 *    copied into a hidden element rather than adding an `id` to markup React renders;
 * 4. `valueId`.
 *
 * With no label of any kind it returns `undefined`, so the name comes from the trigger's
 * content, which is the value.
 *
 * @param triggerRef - The trigger. `.labels` finds labels for a `<button>`; for a
 *   `<div role="button">` they're matched by `options.id`.
 * @param options - The trigger's `id` and the consumer's `aria-label` and `aria-labelledby`.
 */
export function useComposedTriggerLabel(
  triggerRef: React.RefObject<HTMLElement | null>,
  options?: UseComposedTriggerLabelOptions,
): UseComposedTriggerLabelReturn;
/**
 * The call form from 1.15.0 to 1.27.0, kept so apps that call it keep working: pass the id of
 * the element showing the value, and get back an `aria-labelledby` for the trigger, or
 * `undefined` to leave the name to the trigger's content. It works as it did then: an
 * `aria-label` names the trigger on its own, without the value, and a `<label>` with no `id`
 * is given one.
 *
 * @deprecated Call `useComposedTriggerLabel(triggerRef, { id, 'aria-label', 'aria-labelledby' })`
 *   instead. It creates the value's id, reads an `aria-label` before the value, and leaves
 *   labels' ids alone. This form will be removed in the next major version.
 */
export function useComposedTriggerLabel(
  triggerRef: React.RefObject<HTMLElement | null>,
  valueId: string,
  options?: Omit<UseComposedTriggerLabelOptions, 'id'>,
): string | undefined;
export function useComposedTriggerLabel(
  triggerRef: React.RefObject<HTMLElement | null>,
  valueIdOrOptions: string | UseComposedTriggerLabelOptions = {},
  legacyOptions: Omit<UseComposedTriggerLabelOptions, 'id'> = {},
): UseComposedTriggerLabelReturn | string | undefined {
  const isLegacy = typeof valueIdOrOptions === 'string';
  const {
    id,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
  }: UseComposedTriggerLabelOptions = isLegacy ? legacyOptions : valueIdOrOptions;
  const generatedValueId = useId();
  const valueId = isLegacy ? valueIdOrOptions : generatedValueId;
  const labelTextId = useId();
  const [found, setFound] = useState<FoundLabels>({ ids: [], text: undefined });

  // Associated labels are only known once the trigger is in the DOM.
  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    // The 1.27.0 form ignores labels when given an aria-label or aria-labelledby, and finds a
    // div trigger's labels by the element's own id.
    if (isLegacy && (ariaLabel || ariaLabelledBy)) return;
    const labelFor = isLegacy ? el.id : id;

    const nativeLabels = (el as HTMLButtonElement).labels;
    let labels: HTMLLabelElement[] = nativeLabels ? Array.from(nativeLabels) : [];
    if (labels.length === 0 && labelFor) {
      const root = el.getRootNode() as Document | ShadowRoot;
      labels = Array.from(root.querySelectorAll('label')).filter(
        label => label.htmlFor === labelFor,
      );
    }

    if (isLegacy) {
      // As in 1.27.0, give each label without an id one, so it can be referenced.
      labels.forEach((label, index) => {
        if (!label.id) label.id = `${valueId}-label-${index}`;
      });
      setFound({ ids: labels.map(label => label.id), text: undefined });
      return;
    }

    setFound({
      ids: labels.map(label => label.id).filter(Boolean),
      text:
        labels
          .filter(label => !label.id)
          .map(label => label.textContent?.trim())
          .filter(Boolean)
          .join(' ') || undefined,
    });
  }, [triggerRef, id, isLegacy, valueId, ariaLabel, ariaLabelledBy]);

  if (isLegacy) {
    if (ariaLabel) return undefined;
    if (ariaLabelledBy) return `${ariaLabelledBy} ${valueId}`;
    return found.ids.length > 0 ? `${found.ids.join(' ')} ${valueId}` : undefined;
  }

  const consumerIds = (ariaLabelledBy ?? '')
    .split(/\s+/)
    .filter(ref => ref && ref !== id && ref !== valueId);
  const labelIds = [...new Set([...consumerIds, ...found.ids])];
  const labelText = [ariaLabel, found.text].filter(Boolean).join(' ') || undefined;

  const hasLabel = labelIds.length > 0 || Boolean(labelText);
  return {
    valueId,
    labelTextId,
    labelText,
    'aria-labelledby': hasLabel
      ? [...labelIds, labelText ? labelTextId : null, valueId].filter(Boolean).join(' ')
      : undefined,
  };
}

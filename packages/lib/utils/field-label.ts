/**
 * Whether the sender asked for a field with no visible label (engyj's "Hide label"): the box on the page then
 * shows nothing until it's filled - no label, no type name - and its inputs no placeholder.
 */
export const fieldLabelHidden = (meta: unknown): boolean =>
  typeof meta === 'object' && meta !== null && (meta as { hideLabel?: unknown }).hideLabel === true;

/** The text an unfilled field shows on the page: as usual, or nothing when its label is hidden. */
export const shownFieldText = (meta: unknown, text: string): string => (fieldLabelHidden(meta) ? '' : text);

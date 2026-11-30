export type FilledFieldSaveAction = 'insert' | 'replace' | 'skip';

/**
 * What saving a field's dialog does. A filled field is replaced (the server inserts a field only once, so the
 * old value is removed first); saving it unchanged, or saving nothing, does nothing.
 */
export const filledFieldSaveAction = ({
  inserted,
  current,
  next,
}: {
  inserted: boolean;
  current: string | null | undefined;
  next: string | null | undefined;
}): FilledFieldSaveAction => {
  if (!next) {
    return 'skip';
  }

  if (!inserted) {
    return 'insert';
  }

  return next === current ? 'skip' : 'replace';
};

/** The signature a signed field holds: its drawn or uploaded image, else its typed text. */
export const insertedSignatureValue = (
  signature: { signatureImageAsBase64: string | null; typedSignature: string | null } | null | undefined,
): string | null => signature?.signatureImageAsBase64 || signature?.typedSignature || null;

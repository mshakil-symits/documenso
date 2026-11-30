import { describe, expect, it } from 'vitest';

import { filledFieldSaveAction, insertedSignatureValue } from './filled-field-save';

describe('filledFieldSaveAction', () => {
  it('inserts a new value into an empty field', () => {
    expect(filledFieldSaveAction({ inserted: false, current: null, next: 'Jane Doe' })).toBe('insert');
  });

  it('replaces a filled field whose value changed', () => {
    expect(filledFieldSaveAction({ inserted: true, current: 'Jane Doe', next: 'J. Doe' })).toBe('replace');
  });

  it('skips a filled field saved with the same value', () => {
    expect(
      filledFieldSaveAction({
        inserted: true,
        current: 'data:image/png;base64,AAA',
        next: 'data:image/png;base64,AAA',
      }),
    ).toBe('skip');
  });

  it('skips an empty new value', () => {
    expect(filledFieldSaveAction({ inserted: true, current: 'Jane Doe', next: '' })).toBe('skip');
    expect(filledFieldSaveAction({ inserted: false, current: null, next: null })).toBe('skip');
  });
});

describe('insertedSignatureValue', () => {
  it('returns the drawn or uploaded image', () => {
    expect(insertedSignatureValue({ signatureImageAsBase64: 'data:image/png;base64,AAA', typedSignature: null })).toBe(
      'data:image/png;base64,AAA',
    );
  });

  it('returns the typed signature when there is no image', () => {
    expect(insertedSignatureValue({ signatureImageAsBase64: null, typedSignature: 'Jane Doe' })).toBe('Jane Doe');
  });

  it('returns null for an unsigned field', () => {
    expect(insertedSignatureValue(null)).toBeNull();
    expect(insertedSignatureValue(undefined)).toBeNull();
  });
});

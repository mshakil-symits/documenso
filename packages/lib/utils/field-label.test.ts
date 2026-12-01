import { describe, expect, it } from 'vitest';

import { fieldLabelHidden, shownFieldText } from './field-label';

describe('fieldLabelHidden', () => {
  it('is true only when the meta says hideLabel: true', () => {
    expect(fieldLabelHidden({ hideLabel: true })).toBe(true);
    expect(fieldLabelHidden({ hideLabel: false })).toBe(false);
    expect(fieldLabelHidden({ label: 'Name' })).toBe(false);
    expect(fieldLabelHidden(null)).toBe(false);
    expect(fieldLabelHidden(undefined)).toBe(false);
    expect(fieldLabelHidden('hideLabel')).toBe(false);
  });
});

describe('shownFieldText', () => {
  it('shows the text as usual when the label is not hidden', () => {
    expect(shownFieldText({ label: 'Name' }, 'Name')).toBe('Name');
  });

  it('shows nothing on a field whose label is hidden', () => {
    expect(shownFieldText({ label: 'Name', hideLabel: true }, 'Name')).toBe('');
  });
});

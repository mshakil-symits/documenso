import { describe, expect, it } from 'vitest';

import { reportPageScale } from './report-page-scale';

describe('reportPageScale', () => {
  it('leaves Letter and A4 pages at their natural size', () => {
    expect(reportPageScale(612, 792)).toBe(1);
    expect(reportPageScale(595, 842)).toBe(1);
  });

  it('leaves a landscape Letter page at its natural size', () => {
    expect(reportPageScale(792, 612)).toBe(1);
  });

  it('scales up on an oversized page so the report fills it like it fills Letter', () => {
    expect(reportPageScale(2448, 3168)).toBe(4);
  });

  it('scales by the shorter side so a wide, short page still fits its rows', () => {
    expect(reportPageScale(3672, 1224)).toBe(2);
  });
});

import { describe, it, expect } from 'vitest';
import { computeSafeHudPadding } from '../safeAreaCalc';

describe('safeAreaCalc', () => {
  it('adds base HUD margin on top of device cutout insets', () => {
    const pad = computeSafeHudPadding({ topPx: 36, bottomPx: 24, leftPx: 0, rightPx: 0 }, 12);
    expect(pad).toEqual({ topPx: 48, bottomPx: 36, leftPx: 12, rightPx: 12 });
  });
});

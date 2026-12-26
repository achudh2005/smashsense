import { describe, it, expect } from 'vitest';
import { suggestDoublesCallout } from '../commsCues';

describe('commsCues', () => {
  it('returns standard concise doubles callouts', () => {
    expect(suggestDoublesCallout('mid-seam')).toBe('MINE');
    expect(suggestDoublesCallout('deep-boundary')).toBe('OUT');
    expect(suggestDoublesCallout('rotating-back')).toBe('SWITCH');
  });
});

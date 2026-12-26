import { describe, it, expect } from 'vitest';
import { scoreSparringCompatibility } from '../sparringMatch';

describe('sparringMatch', () => {
  it('scores close-rated players with overlapping slots highest', () => {
    expect(scoreSparringCompatibility(40, 3, true).recommended).toBe(true);
    expect(scoreSparringCompatibility(450, 0, false).recommended).toBe(false);
  });
});

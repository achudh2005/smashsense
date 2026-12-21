import { describe, it, expect } from 'vitest';
import { generateSeededBracketOrder } from '../seedingGenerator';

describe('seedingGenerator', () => {
  it('pairs 1 vs N and pads non-power-of-2 counts with BYE', () => {
    const slots = generateSeededBracketOrder(['S1', 'S2', 'S3', 'S4', 'S5', 'S6']);
    expect(slots).toHaveLength(4);
    expect(slots[0].playerA).toBe('S1');
    expect(slots[0].playerB).toBe('BYE');
    expect(slots[2].playerA).toBe('S3');
    expect(slots[2].playerB).toBe('S6');
  });
});

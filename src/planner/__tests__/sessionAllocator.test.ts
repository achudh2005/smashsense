import { describe, it, expect } from 'vitest';
import { allocateSessionMinutes } from '../sessionAllocator';

describe('sessionAllocator', () => {
  it('splits total session time cleanly across all 4 blocks', () => {
    const s = allocateSessionMinutes(90);
    expect(s.warmUp + s.drills + s.matchPlay + s.coolDown).toBe(90);
    expect(s.drills).toBeGreaterThan(s.warmUp);
  });
});

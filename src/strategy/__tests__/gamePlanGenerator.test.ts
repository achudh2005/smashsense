import { describe, it, expect } from 'vitest';
import { generateGamePlan } from '../gamePlanGenerator';

describe('gamePlanGenerator', () => {
  it('returns tailored tactical plans for all archetypes', () => {
    expect(generateGamePlan('attacker').avoid).toContain('lifts');
    expect(generateGamePlan('net-player').pace).toBe('fast');
  });
});

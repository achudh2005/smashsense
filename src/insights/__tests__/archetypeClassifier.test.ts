import { describe, it, expect } from 'vitest';
import { classifyPlayerArchetype } from '../archetypeClassifier';

describe('archetypeClassifier', () => {
  it('classifies distinct playstyles from match stat ratios', () => {
    expect(classifyPlayerArchetype({ smashWinnerSharePercent: 52, netWinnerSharePercent: 20, avgRallyShots: 7 })).toBe('power-attacker');
    expect(classifyPlayerArchetype({ smashWinnerSharePercent: 20, netWinnerSharePercent: 45, avgRallyShots: 8 })).toBe('net-specialist');
    expect(classifyPlayerArchetype({ smashWinnerSharePercent: 20, netWinnerSharePercent: 20, avgRallyShots: 14 })).toBe('marathon-retriever');
    expect(classifyPlayerArchetype({ smashWinnerSharePercent: 30, netWinnerSharePercent: 25, avgRallyShots: 8 })).toBe('all-rounder');
  });
});

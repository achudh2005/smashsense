import { describe, it, expect } from 'vitest';
import { evaluateGameWinner, SCORING_FORMATS } from '../altScoringFormats';

describe('altScoringFormats', () => {
  it('evaluates deuce and cap across alternative formats', () => {
    const f15 = SCORING_FORMATS['classic-15'];
    expect(evaluateGameWinner(15, 14, f15)).toBeNull();
    expect(evaluateGameWinner(16, 14, f15)).toBe('A');
    expect(evaluateGameWinner(21, 20, f15)).toBe('A');

    const f11 = SCORING_FORMATS['sprint-11'];
    expect(evaluateGameWinner(11, 9, f11)).toBe('A');
    expect(evaluateGameWinner(15, 14, f11)).toBe('A');
  });
});

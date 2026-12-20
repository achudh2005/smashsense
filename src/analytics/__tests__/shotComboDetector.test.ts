import { describe, it, expect } from 'vitest';
import { detectWinningCombos } from '../shotComboDetector';

describe('shotComboDetector', () => {
  it('detects recurring winning 2-shot and 3-shot combinations', () => {
    const rallies = [
      { shots: ['clear', 'drop', 'net_kill'], won: true },
      { shots: ['lift', 'drop', 'net_kill'], won: true },
      { shots: ['clear', 'clear', 'out'], won: false },
      { shots: ['clear', 'clear', 'net'], won: false },
    ];
    const combos = detectWinningCombos(rallies, 2, 2);
    expect(combos[0].combo).toBe('drop → net_kill');
    expect(combos[0].winRatePercent).toBe(100);
  });
});

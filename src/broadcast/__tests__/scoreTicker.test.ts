import { describe, it, expect } from 'vitest';
import { formatScoreTicker } from '../scoreTicker';

describe('scoreTicker', () => {
  it('formats TV score bug with server dot and completed games', () => {
    const line = formatScoreTicker({
      nameA: 'Ravi',
      nameB: 'Arjun',
      scoreA: 14,
      scoreB: 12,
      server: 'A',
      games: [[21, 18]],
    });
    expect(line).toBe('21-18 | ● Ravi 14–12 Arjun');
  });
});

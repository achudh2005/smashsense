import { describe, it, expect } from 'vitest';
import { generateIntervalTalkPoints } from '../intervalTalkPoints';

describe('intervalTalkPoints', () => {
  it('generates 3 concise context-aware coaching bullets', () => {
    const tips = generateIntervalTalkPoints({
      scoreSelf: 7,
      scoreOpp: 11,
      unforcedErrors: 6,
      winners: 2,
      opponentWeakSide: 'backhand',
    });
    expect(tips).toHaveLength(3);
    expect(tips[0]).toContain('Down 4');
    expect(tips[2]).toContain('backhand');
  });
});

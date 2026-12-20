import { describe, it, expect } from 'vitest';
import { evaluateGripHealth } from '../gripTracker';

describe('gripTracker', () => {
  it('flags worn towel grip in high humidity for replacement', () => {
    const res = evaluateGripHealth({
      type: 'towel-grip',
      sessionsPlayed: 5,
      hoursPlayed: 7,
      humidity: 'high',
      heavySweat: true,
    });
    expect(res.needsReplacement).toBe(true);
    expect(res.urgency).toBe('replace-now');
  });

  it('reports good health for a fresh replacement grip', () => {
    const res = evaluateGripHealth({
      type: 'replacement-grip',
      sessionsPlayed: 2,
      hoursPlayed: 3,
      humidity: 'low',
    });
    expect(res.needsReplacement).toBe(false);
    expect(res.urgency).toBe('good');
    expect(res.remainingSessions).toBeGreaterThan(5);
  });
});

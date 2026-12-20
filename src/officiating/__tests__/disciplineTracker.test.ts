import { describe, it, expect } from 'vitest';
import { recordMisconduct } from '../disciplineTracker';

describe('disciplineTracker', () => {
  it('escalates yellow to red to black properly', () => {
    const first = recordMisconduct([], 'A', 'Viktor', 'Delay of game');
    expect(first.event.card).toBe('yellow');
    expect(first.awardPointToOpponent).toBe(false);

    const second = recordMisconduct([first.event], 'A', 'Viktor', 'Repeated delay');
    expect(second.event.card).toBe('red');
    expect(second.awardPointToOpponent).toBe(true);

    const dq = recordMisconduct([first.event, second.event], 'A', 'Viktor', 'Severe misconduct', true);
    expect(dq.event.card).toBe('black');
    expect(dq.disqualified).toBe(true);
  });
});

import { describe, it, expect } from 'vitest';
import { scoreSessionWrapUp } from '../sessionWrapUp';

describe('sessionWrapUp', () => {
  it('scores post-session wrap-up checklist completion', () => {
    expect(
      scoreSessionWrapUp({ statsSaved: true, gearLogged: true, cooldownDone: false, hydrated: true })
    ).toEqual({ completed: 3, total: 4, percent: 75, allDone: false });
  });
});

import { describe, it, expect } from 'vitest';
import { formatTextRecap } from '../textRecap';

describe('textRecap', () => {
  it('produces compact shareable text recap', () => {
    const txt = formatTextRecap({
      winner: 'Ravi',
      loser: 'Arjun',
      scoreline: '21-17, 21-19',
      mvp: 'Ravi',
      topSmashKmh: 275,
    });
    expect(txt).toContain('Ravi def. Arjun (21-17, 21-19)');
    expect(txt).toContain('275 km/h');
  });
});

import { describe, it, expect } from 'vitest';
import { buildPreServeRoutine } from '../preServeRoutine';

describe('preServeRoutine', () => {
  it('builds repeatable focus routines with accurate total duration', () => {
    const calm = buildPreServeRoutine('calm');
    const quick = buildPreServeRoutine('quick');
    expect(calm.totalSeconds).toBe(7);
    expect(quick.totalSeconds).toBe(2.5);
  });
});

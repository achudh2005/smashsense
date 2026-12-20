import { describe, it, expect } from 'vitest';
import { buildCoolDownRoutine } from '../coolDownBuilder';

describe('coolDownBuilder', () => {
  it('builds default full-body and custom targeted routines', () => {
    const full = buildCoolDownRoutine();
    const targeted = buildCoolDownRoutine(['shoulders', 'forearms', 'shoulders']);
    expect(full.stretches.length).toBe(6);
    expect(targeted.stretches.length).toBe(2);
    expect(full.estimatedMinutes).toBeGreaterThanOrEqual(targeted.estimatedMinutes);
  });
});

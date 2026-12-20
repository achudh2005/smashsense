import { describe, it, expect } from 'vitest';
import { resolveLetScenario } from '../letDecisionHelper';

describe('letDecisionHelper', () => {
  it('distinguishes LET scenarios from PLAY_ON net serves', () => {
    expect(resolveLetScenario('serve-hits-net-and-goes-over').decision).toBe('PLAY_ON');
    expect(resolveLetScenario('shuttle-disintegrates-mid-rally').decision).toBe('LET');
    expect(resolveLetScenario('outside-distraction').ruleRef).toContain('14.2.5');
  });
});

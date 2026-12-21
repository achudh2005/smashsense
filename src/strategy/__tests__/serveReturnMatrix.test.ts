import { describe, it, expect } from 'vitest';
import { recommendServeReturn } from '../serveReturnMatrix';

describe('serveReturnMatrix', () => {
  it('recommends pushing past a rushing server and attacking flick serves', () => {
    expect(recommendServeReturn('short', true)).toContain('mid-push');
    expect(recommendServeReturn('flick')).toContain('jump-smash');
  });
});

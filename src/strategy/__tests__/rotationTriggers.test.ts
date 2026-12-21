import { describe, it, expect } from 'vitest';
import { getDoublesRotationCue } from '../rotationTriggers';

describe('rotationTriggers', () => {
  it('maps downward shots to front-back and lifts to side-by-side', () => {
    expect(getDoublesRotationCue('smash').targetFormation).toBe('front-back');
    expect(getDoublesRotationCue('lift').targetFormation).toBe('side-by-side');
    expect(getDoublesRotationCue('drive').targetFormation).toBe('hold');
  });
});

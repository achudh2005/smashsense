import { describe, it, expect } from 'vitest';
import { assessFloorGrip } from '../floorGripAdvisor';

describe('floorGripAdvisor', () => {
  it('flags dusty floors with slips as slippery', () => {
    expect(assessFloorGrip('low', 0).status).toBe('optimal');
    expect(assessFloorGrip('high', 2).status).toBe('slippery');
  });
});

import { describe, it, expect } from 'vitest';
import { selectBatteryProfile } from '../batteryProfile';

describe('batteryProfile', () => {
  it('adapts FPS and inference scale to battery level and charging', () => {
    expect(selectBatteryProfile(20, true).mode).toBe('performance');
    expect(selectBatteryProfile(45, false).mode).toBe('balanced');
    expect(selectBatteryProfile(20, false).mode).toBe('saver');
    expect(selectBatteryProfile(10, false).mode).toBe('critical');
  });
});

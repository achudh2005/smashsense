import { describe, it, expect } from 'vitest';
import { recommendCameraPreset } from '../cameraPresetSelector';

describe('cameraPresetSelector', () => {
  it('selects 1080p60 on well-lit flagship and falls back on low battery', () => {
    expect(recommendCameraPreset('flagship', 700, 80)).toBe('1080p60');
    expect(recommendCameraPreset('flagship', 700, 15)).toBe('480p');
    expect(recommendCameraPreset('midrange', 600, 75)).toBe('720p60');
  });
});

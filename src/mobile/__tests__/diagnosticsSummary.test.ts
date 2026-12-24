import { describe, it, expect } from 'vitest';
import { buildDiagnosticsSummary } from '../diagnosticsSummary';

describe('diagnosticsSummary', () => {
  it('rolls up camera, FPS, latency, and battery into overall health', () => {
    expect(
      buildDiagnosticsSummary({ fps: 30, latencyMs: 32, batteryPercent: 80, cameraReady: true }).overall
    ).toBe('ok');
    expect(
      buildDiagnosticsSummary({ fps: 22, latencyMs: 40, batteryPercent: 50, cameraReady: true }).overall
    ).toBe('warn');
    expect(
      buildDiagnosticsSummary({ fps: 30, latencyMs: 30, batteryPercent: 80, cameraReady: false }).overall
    ).toBe('fail');
  });
});

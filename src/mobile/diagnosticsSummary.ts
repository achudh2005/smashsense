export interface DiagnosticsInput {
  fps: number;
  latencyMs: number;
  batteryPercent: number;
  cameraReady: boolean;
}

export interface DiagnosticsReport {
  overall: 'ok' | 'warn' | 'fail';
  checks: Array<{ name: string; status: 'ok' | 'warn' | 'fail' }>;
}

export function buildDiagnosticsSummary(input: DiagnosticsInput): DiagnosticsReport {
  const checks: DiagnosticsReport['checks'] = [
    { name: 'Camera', status: input.cameraReady ? 'ok' : 'fail' },
    { name: 'FPS', status: input.fps >= 28 ? 'ok' : input.fps >= 18 ? 'warn' : 'fail' },
    { name: 'Latency', status: input.latencyMs <= 50 ? 'ok' : input.latencyMs <= 100 ? 'warn' : 'fail' },
    { name: 'Battery', status: input.batteryPercent >= 30 ? 'ok' : input.batteryPercent >= 15 ? 'warn' : 'fail' },
  ];

  const overall = checks.some((c) => c.status === 'fail')
    ? 'fail'
    : checks.some((c) => c.status === 'warn')
      ? 'warn'
      : 'ok';

  return { overall, checks };
}

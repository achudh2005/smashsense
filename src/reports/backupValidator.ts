export interface BackupValidationResult {
  valid: boolean;
  version: number;
  errors: string[];
}

export function validateSmashSenseBackup(payload: unknown): BackupValidationResult {
  const errors: string[] = [];
  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
    return { valid: false, version: 0, errors: ['Backup payload must be a JSON object.'] };
  }

  const obj = payload as Record<string, unknown>;
  const version = typeof obj.schemaVersion === 'number' ? obj.schemaVersion : 0;
  if (version < 1) {
    errors.push('Missing or invalid schemaVersion.');
  }
  if (!Array.isArray(obj.matches)) {
    errors.push('Missing matches array.');
  }
  if (typeof obj.exportedAt !== 'string' || Number.isNaN(Date.parse(obj.exportedAt))) {
    errors.push('Missing or invalid exportedAt ISO timestamp.');
  }

  return {
    valid: errors.length === 0,
    version,
    errors,
  };
}

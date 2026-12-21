export interface PrivacyAuditResult {
  safeToExport: boolean;
  findings: string[];
}

const FORBIDDEN_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'API key field', regex: /AIza[0-9A-Za-z\-_]{20,}|sk-[0-9A-Za-z]{20,}/ },
  { label: 'Base64 video payload', regex: /data:video\//i },
  { label: 'Blob media URL', regex: /blob:https?:\/\//i },
];

export function auditExportPrivacy(payload: unknown): PrivacyAuditResult {
  const serialized = JSON.stringify(payload) ?? '';
  const findings: string[] = [];

  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(serialized)) {
      findings.push(`Blocked sensitive content detected: ${rule.label}`);
    }
  }

  return {
    safeToExport: findings.length === 0,
    findings,
  };
}

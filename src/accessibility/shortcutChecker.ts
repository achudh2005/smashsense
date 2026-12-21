export interface ShortcutConflict {
  key: string;
  actions: string[];
}

export function findShortcutConflicts(bindings: Record<string, string>): ShortcutConflict[] {
  const byKey = new Map<string, string[]>();

  for (const [action, rawKey] of Object.entries(bindings)) {
    const key = rawKey.trim().toLowerCase();
    if (!key) continue;
    const list = byKey.get(key) ?? [];
    list.push(action);
    byKey.set(key, list);
  }

  const conflicts: ShortcutConflict[] = [];
  for (const [key, actions] of byKey.entries()) {
    if (actions.length > 1) {
      conflicts.push({ key, actions });
    }
  }
  return conflicts;
}

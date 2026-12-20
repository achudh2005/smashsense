export type MatchContext = 'casual' | 'club-night' | 'tournament';

export interface ChecklistItem {
  id: string;
  label: string;
  category: 'equipment' | 'apparel' | 'hydration' | 'recovery' | 'documents';
  required: boolean;
  checked: boolean;
}

export function generateKitChecklist(context: MatchContext, includeDoublesPartnerItems = false): ChecklistItem[] {
  const items: ChecklistItem[] = [
    { id: 'racket-1', label: 'Primary racket (strung & gripped)', category: 'equipment', required: true, checked: false },
    { id: 'racket-2', label: 'Backup racket', category: 'equipment', required: context !== 'casual', checked: false },
    { id: 'shoes', label: 'Non-marking court shoes', category: 'apparel', required: true, checked: false },
    { id: 'socks', label: 'Extra cushioned athletic socks', category: 'apparel', required: true, checked: false },
    { id: 'water', label: 'Water bottle (750 mL+)', category: 'hydration', required: true, checked: false },
    { id: 'towel', label: 'Sweat towel', category: 'apparel', required: true, checked: false },
    { id: 'grip', label: 'Spare overgrips & grip tape', category: 'equipment', required: context !== 'casual', checked: false },
    { id: 'shuttles', label: 'Fresh shuttle tube (correct speed)', category: 'equipment', required: true, checked: false },
  ];

  if (context === 'tournament') {
    items.push(
      { id: 'electrolytes', label: 'Electrolyte mix / energy gels', category: 'hydration', required: true, checked: false },
      { id: 'shirts', label: '2–3 spare dry-fit jerseys', category: 'apparel', required: true, checked: false },
      { id: 'bandages', label: 'Athletic tape & ankle brace', category: 'recovery', required: false, checked: false },
      { id: 'id-card', label: 'Player ID / tournament registration', category: 'documents', required: true, checked: false },
      { id: 'racket-3', label: 'Third racket (different tension)', category: 'equipment', required: false, checked: false }
    );
  } else if (context === 'club-night') {
    items.push({ id: 'electrolytes', label: 'Electrolyte drink', category: 'hydration', required: false, checked: false });
  }

  if (includeDoublesPartnerItems) {
    items.push({
      id: 'matching-kit',
      label: 'Coordinated team jersey with partner',
      category: 'apparel',
      required: context === 'tournament',
      checked: false,
    });
  }

  return items;
}

export function getChecklistProgress(items: ChecklistItem[]): {
  completed: number;
  total: number;
  percent: number;
  readyToPlay: boolean;
} {
  const completed = items.filter((i) => i.checked).length;
  const total = items.length;
  const readyToPlay = items.filter((i) => i.required).every((i) => i.checked);
  return {
    completed,
    total,
    percent: total === 0 ? 100 : Math.round((completed / total) * 100),
    readyToPlay,
  };
}

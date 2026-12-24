export type LayoutMode = 'phone-portrait' | 'phone-landscape' | 'tablet-landscape' | 'desktop';

export function resolveLayoutMode(widthPx: number, heightPx: number): LayoutMode {
  if (widthPx >= 1200) return 'desktop';
  if (widthPx >= 840 && widthPx > heightPx) return 'tablet-landscape';
  if (widthPx > heightPx) return 'phone-landscape';
  return 'phone-portrait';
}

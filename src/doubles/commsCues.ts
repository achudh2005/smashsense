export type AmbiguousZone = 'mid-seam' | 'deep-boundary' | 'net-pop' | 'rotating-back';

export function suggestDoublesCallout(zone: AmbiguousZone): 'MINE' | 'OUT' | 'SWITCH' | 'PUSH' {
  switch (zone) {
    case 'mid-seam':
      return 'MINE';
    case 'deep-boundary':
      return 'OUT';
    case 'net-pop':
      return 'PUSH';
    case 'rotating-back':
      return 'SWITCH';
  }
}

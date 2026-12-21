export type IncomingServe = 'short' | 'flick' | 'drive' | 'high';
export type ReturnOption = 'net-spin' | 'mid-push' | 'cross-drop' | 'jump-smash' | 'fast-drive' | 'deep-lift';

export function recommendServeReturn(serve: IncomingServe, serverRushesNet = false): ReturnOption[] {
  if (serve === 'short') {
    return serverRushesNet ? ['mid-push', 'deep-lift'] : ['net-spin', 'mid-push'];
  }
  if (serve === 'flick') {
    return ['jump-smash', 'cross-drop'];
  }
  if (serve === 'drive') {
    return ['fast-drive', 'net-spin'];
  }
  return ['jump-smash', 'cross-drop'];
}

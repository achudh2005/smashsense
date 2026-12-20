export type DisputeScenario =
  | 'shuttle-stuck-in-net-over'
  | 'shuttle-stuck-in-net-top'
  | 'shuttle-disintegrates-mid-rally'
  | 'outside-distraction'
  | 'receiver-not-ready'
  | 'unsighted-line-call'
  | 'serve-hits-net-and-goes-over';

export interface LetDecision {
  decision: 'LET' | 'PLAY_ON' | 'FAULT';
  ruleRef: string;
  explanation: string;
}

const DECISIONS: Record<DisputeScenario, LetDecision> = {
  'shuttle-stuck-in-net-over': {
    decision: 'LET',
    ruleRef: 'BWF Law 14.2.2',
    explanation: 'If the shuttle passes over the net and gets caught on the net (except on service), call a LET.',
  },
  'shuttle-stuck-in-net-top': {
    decision: 'LET',
    ruleRef: 'BWF Law 14.2.2',
    explanation: 'If the shuttle is caught on top of the net during a rally, replay the point (LET).',
  },
  'shuttle-disintegrates-mid-rally': {
    decision: 'LET',
    ruleRef: 'BWF Law 14.2.4',
    explanation: 'If the cork separates completely from the skirt during play, call a LET and replace the shuttle.',
  },
  'outside-distraction': {
    decision: 'LET',
    ruleRef: 'BWF Law 14.2.5',
    explanation: 'Unforeseen or accidental hindrance (e.g., stray shuttle entering court) results in a LET.',
  },
  'receiver-not-ready': {
    decision: 'LET',
    ruleRef: 'BWF Law 14.2.1',
    explanation: 'If the server serves before the receiver is ready, call a LET unless the receiver attempts to return.',
  },
  'unsighted-line-call': {
    decision: 'LET',
    ruleRef: 'BWF Law 14.2.6',
    explanation: 'When neither line judge nor umpire can see the landing clearly, call a LET.',
  },
  'serve-hits-net-and-goes-over': {
    decision: 'PLAY_ON',
    ruleRef: 'BWF Law 9.1',
    explanation: 'Unlike tennis, a badminton serve that clips the net and lands in the correct service box is legal.',
  },
};

export function resolveLetScenario(scenario: DisputeScenario): LetDecision {
  return DECISIONS[scenario];
}

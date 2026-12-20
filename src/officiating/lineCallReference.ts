export type LineJudgeSignalId = 'IN' | 'OUT' | 'UNSIGHTED' | 'FOOT_FAULT';

export interface LineJudgeSignalInfo {
  id: LineJudgeSignalId;
  title: string;
  gesture: string;
  verbalCall: string;
  note: string;
}

export const LINE_JUDGE_SIGNALS: LineJudgeSignalInfo[] = [
  {
    id: 'IN',
    title: 'Shuttle IN',
    gesture: 'Extend both hands downward toward the line.',
    verbalCall: '(Silent — gesture only)',
    note: 'A shuttle touching any part of the boundary line is strictly IN.',
  },
  {
    id: 'OUT',
    title: 'Shuttle OUT',
    gesture: 'Extend both arms horizontally to the sides.',
    verbalCall: 'OUT! (loud and immediate)',
    note: 'Signal only after the shuttle has completely hit the floor.',
  },
  {
    id: 'UNSIGHTED',
    title: 'Unsighted / Blocked View',
    gesture: 'Cover both eyes with hands.',
    verbalCall: '(Silent)',
    note: 'Umpire may overrule or call a LET if also unsighted.',
  },
  {
    id: 'FOOT_FAULT',
    title: 'Service Foot Fault',
    gesture: 'Point toward the server’s foot or raise open hand.',
    verbalCall: 'FAULT!',
    note: 'Both feet must stay stationary in contact with the court during service.',
  },
];

export function getSignalReference(id: LineJudgeSignalId): LineJudgeSignalInfo {
  return LINE_JUDGE_SIGNALS.find((s) => s.id === id)!;
}

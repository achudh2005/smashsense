import { describe, it, expect } from 'vitest';
import { parseVoiceCommand } from '../voiceCommandParser';

describe('voiceCommandParser', () => {
  it('maps natural spoken phrases to structured actions', () => {
    expect(parseVoiceCommand('Point A')).toBe('POINT_A');
    expect(parseVoiceCommand('please undo last')).toBe('UNDO');
    expect(parseVoiceCommand('Hawk Eye challenge')).toBe('CHALLENGE');
    expect(parseVoiceCommand('next game')).toBe('NEXT_GAME');
    expect(parseVoiceCommand('something random')).toBe('UNKNOWN');
  });
});

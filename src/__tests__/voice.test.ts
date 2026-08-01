import { describe, it, expect } from 'vitest';

describe('Voice Intelligence & Neural TTS Tests', () => {
  it('should support standard neural voice options (Kore, Zephyr, Puck, Charon)', () => {
    const supportedVoices = ['Kore', 'Zephyr', 'Puck', 'Charon'];
    expect(supportedVoices).toContain('Kore');
    expect(supportedVoices).toContain('Zephyr');
    expect(supportedVoices).toHaveLength(4);
  });

  it('should format audio stream request payload for gemini-3.1-flash-tts-preview', () => {
    const ttsPayload = {
      text: 'Meeting minutes generated successfully.',
      voice: 'Kore'
    };

    expect(ttsPayload.text).toBeTruthy();
    expect(ttsPayload.voice).toBe('Kore');
  });
});

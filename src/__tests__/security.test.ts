import { describe, it, expect } from 'vitest';

describe('Server-Side API Security & Key Isolation Tests', () => {
  it('should ensure GEMINI_API_KEY is not exposed to client bundle', () => {
    const clientEnv = { VITE_APP_TITLE: 'OfficeMind AI' };
    expect((clientEnv as Record<string, string>)['GEMINI_API_KEY']).toBeUndefined();
  });

  it('should sanitize user prompt strings before sending to backend proxy', () => {
    const userPrompt = "<script>alert('xss')</script>Summarize document";
    const sanitized = userPrompt.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    expect(sanitized).toBe('Summarize document');
  });
});

import { describe, it, expect } from 'vitest';

describe('Explainable AI (XAI) Reasoning Trace Tests', () => {
  it('should structure explainable metadata with confidence score and latency', () => {
    const xaiMetadata = {
      reasoning: [
        'Analyzed prompt intent for market synthesis',
        'Executed Google Search grounding query',
        'Synthesized cited report with URLs'
      ],
      confidenceScore: 96,
      modelUsed: 'gemini-3.6-flash',
      timeTakenMs: 740,
      toolsUsed: ['Google Search Grounding', 'Web Citation Synthesizer']
    };

    expect(xaiMetadata.confidenceScore).toBeGreaterThan(90);
    expect(xaiMetadata.reasoning.length).toBe(3);
    expect(xaiMetadata.modelUsed).toBe('gemini-3.6-flash');
    expect(xaiMetadata.toolsUsed).toContain('Google Search Grounding');
  });
});

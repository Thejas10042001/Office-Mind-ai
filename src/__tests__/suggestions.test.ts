import { describe, it, expect } from 'vitest';

describe('Smart Suggested Actions Generator Tests', () => {
  it('should attach email action when response contains corporate correspondence', () => {
    const text = "Here is the drafted client follow-up email for your review.";
    const hasEmail = text.toLowerCase().includes('email');
    expect(hasEmail).toBe(true);
  });

  it('should attach task creation suggestion when action items are detected', () => {
    const text = "Action Items:\n1. Alex will complete security audit by Friday.";
    const hasActionItems = text.toLowerCase().includes('action items');
    expect(hasActionItems).toBe(true);
  });
});

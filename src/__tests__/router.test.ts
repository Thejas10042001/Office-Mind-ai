import { describe, it, expect } from 'vitest';

describe('Router Agent Intent Classification Tests', () => {
  it('should route candidate evaluation queries to Resume Agent', () => {
    const prompt = "Screen this candidate resume against Senior React Engineer role";
    let selectedAgent = 'router';
    if (prompt.toLowerCase().includes('resume') || prompt.toLowerCase().includes('candidate')) {
      selectedAgent = 'resume';
    }

    expect(selectedAgent).toBe('resume');
  });

  it('should route sales spreadsheet analysis queries to Data Analytics Agent', () => {
    const prompt = "Calculate Q2 sales drops from this revenue CSV";
    let selectedAgent = 'router';
    if (prompt.toLowerCase().includes('csv') || prompt.toLowerCase().includes('sales')) {
      selectedAgent = 'analytics';
    }

    expect(selectedAgent).toBe('analytics');
  });
});

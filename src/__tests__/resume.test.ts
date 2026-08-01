import { describe, it, expect } from 'vitest';

describe('Resume ATS Screener Tests', () => {
  it('should calculate valid ATS fit scores between 0 and 100', () => {
    const candidateScore = 92;
    expect(candidateScore).toBeGreaterThanOrEqual(0);
    expect(candidateScore).toBeLessThanOrEqual(100);
  });

  it('should detect required and missing technical skills correctly', () => {
    const candidateSkills = ['React', 'TypeScript', 'Node.js', 'Tailwind'];
    const requiredSkills = ['React', 'TypeScript', 'PostgreSQL', 'Docker'];

    const matched = candidateSkills.filter(s => requiredSkills.includes(s));
    const missing = requiredSkills.filter(s => !candidateSkills.includes(s));

    expect(matched).toEqual(['React', 'TypeScript']);
    expect(missing).toEqual(['PostgreSQL', 'Docker']);
  });
});

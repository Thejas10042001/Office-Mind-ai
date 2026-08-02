import { describe, it, expect } from 'vitest';
import { cleanResumeText } from '../../server/services/resumeParser';
import { calculateCosineSimilarity } from '../../server/services/embeddingEngine';
import { extractJobRequirements, calculateATSMetrics } from '../../server/services/atsScorer';

describe('Production Hybrid ATS Pipeline Tests', () => {
  it('should clean noisy OCR resume artifacts', () => {
    const raw = "  John   Doe \r\n\r\n Senior Engineer \t\t with React & Node ";
    const cleaned = cleanResumeText(raw);
    expect(cleaned).toBe("John Doe \n Senior Engineer with React & Node");
  });

  it('should calculate accurate Cosine Similarity between 768-dim vectors', () => {
    const vecA = [1, 0, 1, 0];
    const vecB = [1, 0, 1, 0];
    const vecC = [0, 1, 0, 1];

    expect(calculateCosineSimilarity(vecA, vecB)).toBeCloseTo(1.0, 4);
    expect(calculateCosineSimilarity(vecA, vecC)).toBe(0);
  });

  it('should extract job requirements and experience years from JD text', () => {
    const jdText = "Looking for Senior Engineer with 5+ years experience in React, TypeScript, Python, and Docker.";
    const reqs = extractJobRequirements(jdText);

    expect(reqs.minYearsExperience).toBe(5);
    expect(reqs.requiredSkills).toContain('React');
    expect(reqs.requiredSkills).toContain('TypeScript');
    expect(reqs.requiredSkills).toContain('Python');
    expect(reqs.requiredSkills).toContain('Docker');
  });

  it('should calculate deterministic weighted ATS score metrics accurately', () => {
    const mockResume = {
      contactInfo: { name: 'Elena Rostova' },
      summary: 'Experienced Full Stack AI Engineer',
      skills: {
        technical: ['React', 'TypeScript', 'Node.js', 'Python'],
        soft: ['Leadership'],
        toolsAndFrameworks: ['Docker', 'Git']
      },
      experience: [
        { company: 'Tech Corp', role: 'Staff Engineer', duration: '5 yrs', years: 5, highlights: ['Built LLM apps'] }
      ],
      education: [{ degree: 'M.S. Computer Science', institution: 'Stanford University' }],
      certifications: ['AWS Certified Solutions Architect'],
      projects: [{ title: 'Multi-Agent ATS Engine', description: 'Built hybrid screener', technologies: ['React', 'Python'] }],
      totalExperienceYears: 6
    };

    const mockJd = {
      title: 'Senior Full Stack AI Engineer',
      requiredSkills: ['React', 'TypeScript', 'Node.js', 'Python', 'Docker'],
      minYearsExperience: 5,
      descriptionText: 'Looking for 5+ years experience in React, TypeScript, Node.js, Python, Docker.'
    };

    // Cosine similarity 0.85
    const metrics = calculateATSMetrics(mockResume, mockJd, 0.85);

    expect(metrics.atsScore).toBeGreaterThanOrEqual(80);
    expect(metrics.recommendation).toBe('Strong Hire');
    expect(metrics.matchedSkills).toContain('React');
    expect(metrics.breakdown.skillMatchScore).toBe(100);
  });
});

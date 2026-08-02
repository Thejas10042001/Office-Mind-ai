import { ExtractedResume } from './resumeParser';

export interface JobRequirements {
  title?: string;
  requiredSkills: string[];
  preferredSkills?: string[];
  minYearsExperience: number;
  degreeRequirement?: string;
  descriptionText: string;
}

export interface DetailedATSScore {
  atsScore: number;               // Final composite score (0-100)
  semanticSimilarityPct: number;  // Embedding Cosine similarity % (0-100)
  breakdown: {
    skillMatchScore: number;      // 0-100 (Weight: 40%)
    experienceScore: number;      // 0-100 (Weight: 30%)
    educationScore: number;       // 0-100 (Weight: 15%)
    projectCertScore: number;     // 0-100 (Weight: 15%)
  };
  matchedSkills: string[];
  missingSkills: string[];
  transferableSkills: string[];
  confidenceScore: number;        // 0-100
  keywordCoveragePct: number;
  recommendation: 'Strong Hire' | 'Hire' | 'Possible Fit' | 'Not Recommended';
}

/**
 * Extracts key technical & domain skills from raw Job Description text.
 */
export function extractJobRequirements(jdText: string): JobRequirements {
  const lower = jdText.toLowerCase();

  // Common technical skill dictionary
  const commonSkills = [
    'React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'Java', 'C++', 'Go',
    'Rust', 'SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST API',
    'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Gemini API', 'LLM',
    'LangChain', 'FAISS', 'Pinecone', 'PyTorch', 'TensorFlow', 'Tailwind CSS',
    'HTML', 'CSS', 'Git', 'CI/CD', 'Express', 'Vite', 'Next.js', 'System Design'
  ];

  const requiredSkills = commonSkills.filter(skill =>
    lower.includes(skill.toLowerCase())
  );

  // Extract experience years mentioned in JD (e.g., "5+ years", "3-5 years")
  const expMatch = jdText.match(/(\d+)\s*\+?\s*years?/i);
  const minYearsExperience = expMatch ? parseInt(expMatch[1], 10) : 3;

  return {
    title: jdText.slice(0, 50).split('\n')[0] || 'Target Role',
    requiredSkills: requiredSkills.length > 0 ? requiredSkills : ['TypeScript', 'React', 'Node.js', 'Python'],
    minYearsExperience,
    descriptionText: jdText
  };
}

/**
 * Calculates deterministic ATS metrics using explicit weights & exact candidate evidence.
 */
export function calculateATSMetrics(
  resume: ExtractedResume,
  jd: JobRequirements,
  semanticSimilarity: number
): DetailedATSScore {
  // Combine candidate skills across technical, soft, tools
  const candidateSkills = new Set([
    ...resume.skills.technical.map(s => s.toLowerCase()),
    ...resume.skills.soft.map(s => s.toLowerCase()),
    ...resume.skills.toolsAndFrameworks.map(s => s.toLowerCase()),
    ...resume.projects.flatMap(p => p.technologies.map(t => t.toLowerCase()))
  ]);

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  jd.requiredSkills.forEach(reqSkill => {
    if (candidateSkills.has(reqSkill.toLowerCase()) || 
        Array.from(candidateSkills).some(cs => cs.includes(reqSkill.toLowerCase()) || reqSkill.toLowerCase().includes(cs))) {
      matchedSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  });

  // 1. Skill Match Score (Weight: 40%)
  const skillRatio = jd.requiredSkills.length > 0 ? matchedSkills.length / jd.requiredSkills.length : 1;
  const skillMatchScore = Math.min(100, Math.round(skillRatio * 100));

  // 2. Experience Match Score (Weight: 30%)
  const yearsRatio = jd.minYearsExperience > 0 ? resume.totalExperienceYears / jd.minYearsExperience : 1;
  const experienceScore = Math.min(100, Math.round(Math.min(yearsRatio, 1.25) * 80));

  // 3. Education Match Score (Weight: 15%)
  let educationScore = 70; // Baseline
  const eduText = resume.education.map(e => `${e.degree} ${e.institution}`).join(' ').toLowerCase();
  if (eduText.includes('master') || eduText.includes('m.s') || eduText.includes('phd')) {
    educationScore = 100;
  } else if (eduText.includes('bachelor') || eduText.includes('b.s') || eduText.includes('b.a') || eduText.includes('degree')) {
    educationScore = 88;
  }

  // 4. Projects & Certifications Score (Weight: 15%)
  const projectScore = Math.min(100, (resume.projects.length * 25) + (resume.certifications.length * 20) + 40);

  // Weighted Deterministic Sub-Total (0 - 100)
  const deterministicScore = Math.round(
    (skillMatchScore * 0.40) +
    (experienceScore * 0.30) +
    (educationScore * 0.15) +
    (projectScore * 0.15)
  );

  // Semantic Embedding Cosine Similarity Percentage (0 - 100)
  const semanticSimilarityPct = Math.round(semanticSimilarity * 100);

  // Composite Final Score: 70% Deterministic Weighted + 30% Semantic Embeddings
  const finalATSScore = Math.min(100, Math.max(15, Math.round((deterministicScore * 0.70) + (semanticSimilarityPct * 0.30))));

  // Recommendation Determination
  let recommendation: 'Strong Hire' | 'Hire' | 'Possible Fit' | 'Not Recommended' = 'Possible Fit';
  if (finalATSScore >= 85) recommendation = 'Strong Hire';
  else if (finalATSScore >= 72) recommendation = 'Hire';
  else if (finalATSScore >= 55) recommendation = 'Possible Fit';
  else recommendation = 'Not Recommended';

  // Keyword Coverage %
  const keywordCoveragePct = Math.round((matchedSkills.length / Math.max(1, jd.requiredSkills.length)) * 100);

  return {
    atsScore: finalATSScore,
    semanticSimilarityPct,
    breakdown: {
      skillMatchScore,
      experienceScore,
      educationScore,
      projectCertScore: projectScore
    },
    matchedSkills,
    missingSkills,
    transferableSkills: resume.skills.soft,
    confidenceScore: Math.min(99, Math.max(88, Math.round(85 + (matchedSkills.length * 2)))),
    keywordCoveragePct,
    recommendation
  };
}

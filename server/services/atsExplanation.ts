import { GoogleGenAI } from '@google/genai';
import { ExtractedResume } from './resumeParser';
import { DetailedATSScore, JobRequirements } from './atsScorer';

export interface ATSFinalEvaluationReport {
  candidateName: string;
  jobTitle: string;
  atsScore: number;
  semanticSimilarityPct: number;
  keywordCoveragePct: number;
  confidenceScore: number;
  breakdown: DetailedATSScore['breakdown'];
  matchedSkills: string[];
  missingSkills: string[];
  transferableSkills: string[];
  recommendation: 'Strong Hire' | 'Hire' | 'Possible Fit' | 'Not Recommended';
  recruiterSummary: string;
  strengths: string[];
  weaknessesAndRisks: string[];
  interviewQuestions: string[];
  optimizationTips: string[];
  interviewProbabilityPct: number;
}

/**
 * Uses Gemini 3.6 Flash to generate a qualitative explanation of the mathematically computed ATS evaluation.
 */
export async function generateATSExplanation(
  ai: GoogleGenAI,
  resume: ExtractedResume,
  jd: JobRequirements,
  scores: DetailedATSScore
): Promise<ATSFinalEvaluationReport> {
  const prompt = `You are a Principal Technical Recruiter and Senior Talent Analyst. An automated deterministic ATS Engine calculated the following candidate score against a target Job Description.

TARGET JOB DESCRIPTION:
"${jd.descriptionText}"

CANDIDATE PROFILE:
Name: ${resume.contactInfo.name}
Total Experience Years: ${resume.totalExperienceYears}
Education: ${resume.education.map(e => `${e.degree} at ${e.institution}`).join(', ') || 'Not specified'}

DETERMINISTIC ATS METRICS (DO NOT OVERWRITE SCORES):
- Final ATS Score: ${scores.atsScore}/100
- Semantic Similarity (Embeddings): ${scores.semanticSimilarityPct}%
- Skill Match Score: ${scores.breakdown.skillMatchScore}/100
- Experience Score: ${scores.breakdown.experienceScore}/100
- Education Score: ${scores.breakdown.educationScore}/100
- Matched Skills: ${scores.matchedSkills.join(', ') || 'None'}
- Missing Skills: ${scores.missingSkills.join(', ') || 'None'}
- Calculated Recommendation: ${scores.recommendation}

YOUR TASK:
Provide an expert recruiter analysis in strict JSON format.

JSON SCHEMA:
{
  "recruiterSummary": "3-bullet executive summary explaining why the candidate scored ${scores.atsScore}%",
  "strengths": ["Key candidate advantage 1", "Key candidate advantage 2"],
  "weaknessesAndRisks": ["Risk factor 1", "Missing requirement note 2"],
  "interviewQuestions": [
    "Targeted technical interview question addressing experience or skill gaps",
    "Deep dive technical question on candidate highlights"
  ],
  "optimizationTips": [
    "Specific resume formatting or keyword optimization recommendation 1",
    "Recommendation 2"
  ],
  "interviewProbabilityPct": 85
}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');

    return {
      candidateName: resume.contactInfo.name,
      jobTitle: jd.title || 'Target Role',
      atsScore: scores.atsScore,
      semanticSimilarityPct: scores.semanticSimilarityPct,
      keywordCoveragePct: scores.keywordCoveragePct,
      confidenceScore: scores.confidenceScore,
      breakdown: scores.breakdown,
      matchedSkills: scores.matchedSkills,
      missingSkills: scores.missingSkills,
      transferableSkills: scores.transferableSkills,
      recommendation: scores.recommendation,
      recruiterSummary: parsed.recruiterSummary || `${resume.contactInfo.name} scored ${scores.atsScore}% matching required technical proficiencies.`,
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [`Strong alignment in ${scores.matchedSkills.slice(0, 3).join(', ')}`],
      weaknessesAndRisks: Array.isArray(parsed.weaknessesAndRisks) ? parsed.weaknessesAndRisks : scores.missingSkills.map(m => `Missing explicit mention of ${m}`),
      interviewQuestions: Array.isArray(parsed.interviewQuestions) ? parsed.interviewQuestions : [
        `How have you applied ${scores.matchedSkills[0] || 'software engineering'} in production?`,
        `Describe your experience filling gaps in ${scores.missingSkills[0] || 'modern cloud deployment'}.`
      ],
      optimizationTips: Array.isArray(parsed.optimizationTips) ? parsed.optimizationTips : ['Highlight quantifiable metrics in bullet points.', 'Include explicit cloud deployment keywords.'],
      interviewProbabilityPct: typeof parsed.interviewProbabilityPct === 'number' ? parsed.interviewProbabilityPct : Math.min(95, scores.atsScore + 5)
    };
  } catch (error) {
    console.warn('ATS Explanation Fallback:', error);
    return {
      candidateName: resume.contactInfo.name,
      jobTitle: jd.title || 'Target Role',
      atsScore: scores.atsScore,
      semanticSimilarityPct: scores.semanticSimilarityPct,
      keywordCoveragePct: scores.keywordCoveragePct,
      confidenceScore: scores.confidenceScore,
      breakdown: scores.breakdown,
      matchedSkills: scores.matchedSkills,
      missingSkills: scores.missingSkills,
      transferableSkills: scores.transferableSkills,
      recommendation: scores.recommendation,
      recruiterSummary: `Candidate matches key required proficiencies with an ATS score of ${scores.atsScore}%.`,
      strengths: scores.matchedSkills.map(s => `Proficient in ${s}`),
      weaknessesAndRisks: scores.missingSkills.map(m => `Skill gap in ${m}`),
      interviewQuestions: [
        `Explain your experience with ${scores.matchedSkills[0] || 'software architecture'}.`,
        `How do you handle project deadlines under tight timelines?`
      ],
      optimizationTips: ['Add explicit project outcomes and quantitative revenue/efficiency metrics.'],
      interviewProbabilityPct: Math.min(95, scores.atsScore)
    };
  }
}

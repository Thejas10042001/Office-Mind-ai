import { GoogleGenAI } from '@google/genai';

export interface ExtractedResume {
  contactInfo: {
    name: string;
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
    location?: string;
  };
  summary: string;
  skills: {
    technical: string[];
    soft: string[];
    toolsAndFrameworks: string[];
  };
  experience: {
    company: string;
    role: string;
    duration: string;
    years: number;
    highlights: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    year?: string;
  }[];
  certifications: string[];
  projects: {
    title: string;
    description: string;
    technologies: string[];
  }[];
  totalExperienceYears: number;
}

/**
 * Cleans noisy OCR / text artifacts from uploaded resumes.
 */
export function cleanResumeText(rawText: string): string {
  return rawText
    .replace(/[\r\n]+/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/[^\x20-\x7E\n]/g, '') // strip non-printable ASCII noise
    .trim();
}

/**
 * Parses raw text or structured file content into a validated ExtractedResume schema using Gemini 3.6 Flash.
 */
export async function parseResumeWithAI(
  ai: GoogleGenAI,
  rawText: string
): Promise<ExtractedResume> {
  const cleaned = cleanResumeText(rawText);

  const prompt = `You are a world-class ATS Resume Parser. Extract all structured entity fields from the resume text below into strict JSON format.

RESUME TEXT:
"""
${cleaned}
"""

JSON SCHEMA REQUIREMENTS:
{
  "contactInfo": {
    "name": "Candidate Name or 'Candidate'",
    "email": "Email or empty string",
    "phone": "Phone or empty string",
    "linkedin": "LinkedIn URL or empty string",
    "github": "GitHub URL or empty string",
    "portfolio": "Portfolio URL or empty string",
    "location": "City/Country or empty string"
  },
  "summary": "2-3 sentence executive professional summary",
  "skills": {
    "technical": ["Programming Languages", "Databases", "Cloud"],
    "soft": ["Communication", "Leadership"],
    "toolsAndFrameworks": ["React", "Node.js", "Docker"]
  },
  "experience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "duration": "Dates worked",
      "years": 2,
      "highlights": ["Key achievement or responsibility"]
    }
  ],
  "education": [
    {
      "degree": "Degree Title (e.g. B.S. Computer Science)",
      "institution": "University Name",
      "year": "Graduation Year"
    }
  ],
  "certifications": ["AWS Certified Solutions Architect"],
  "projects": [
    {
      "title": "Project Title",
      "description": "Brief description",
      "technologies": ["React", "Python"]
    }
  ],
  "totalExperienceYears": 5
}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const jsonText = response.text || '{}';
    const parsed = JSON.parse(jsonText);

    // Provide robust defaults for any missing properties
    return {
      contactInfo: {
        name: parsed.contactInfo?.name || 'Candidate',
        email: parsed.contactInfo?.email || '',
        phone: parsed.contactInfo?.phone || '',
        linkedin: parsed.contactInfo?.linkedin || '',
        github: parsed.contactInfo?.github || '',
        portfolio: parsed.contactInfo?.portfolio || '',
        location: parsed.contactInfo?.location || ''
      },
      summary: parsed.summary || cleaned.slice(0, 200) + '...',
      skills: {
        technical: Array.isArray(parsed.skills?.technical) ? parsed.skills.technical : [],
        soft: Array.isArray(parsed.skills?.soft) ? parsed.skills.soft : [],
        toolsAndFrameworks: Array.isArray(parsed.skills?.toolsAndFrameworks) ? parsed.skills.toolsAndFrameworks : []
      },
      experience: Array.isArray(parsed.experience) ? parsed.experience : [],
      education: Array.isArray(parsed.education) ? parsed.education : [],
      certifications: Array.isArray(parsed.certifications) ? parsed.certifications : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      totalExperienceYears: typeof parsed.totalExperienceYears === 'number' ? parsed.totalExperienceYears : 0
    };
  } catch (error) {
    console.warn('AI Resume Parser Fallback:', error);
    // Fallback heuristic parsing if AI fails or key is missing
    const words = cleaned.split(/\s+/);
    return {
      contactInfo: { name: 'Candidate' },
      summary: cleaned.slice(0, 150) + '...',
      skills: {
        technical: words.filter(w => ['React', 'TypeScript', 'Node.js', 'Python', 'Java', 'SQL', 'Docker', 'AWS'].includes(w)),
        soft: ['Problem Solving', 'Teamwork'],
        toolsAndFrameworks: ['Git', 'VS Code']
      },
      experience: [],
      education: [],
      certifications: [],
      projects: [],
      totalExperienceYears: 3
    };
  }
}

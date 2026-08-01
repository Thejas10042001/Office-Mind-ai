export type AgentId =
  | 'router'
  | 'research'
  | 'document'
  | 'meeting'
  | 'resume'
  | 'analytics'
  | 'email'
  | 'knowledge'
  | 'calendar'
  | 'task';

export interface AgentInfo {
  id: AgentId;
  name: string;
  role: string;
  description: string;
  icon: string;
  badgeColor: string;
  capabilities: string[];
  systemPrompt: string;
  active: boolean;
}

export interface ExplainableMetadata {
  reasoning: string[];
  confidenceScore: number; // 0-100
  sourcesUsed: { title: string; url?: string; snippet?: string }[];
  modelUsed: string;
  timeTakenMs: number;
  toolsUsed: string[];
  collaboratingAgents?: AgentId[];
}

export interface SmartSuggestion {
  id: string;
  label: string;
  actionType: 'export_pdf' | 'export_csv' | 'create_task' | 'send_email' | 'generate_mindmap' | 'custom_prompt';
  payload?: any;
}

export interface ChartDataPayload {
  type: 'bar' | 'line' | 'pie' | 'area';
  title: string;
  xAxisKey: string;
  dataKeys: string[];
  data: Array<Record<string, any>>;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  agentId?: AgentId;
  content: string;
  timestamp: string;
  explainable?: ExplainableMetadata;
  suggestions?: SmartSuggestion[];
  attachments?: UploadedFile[];
  chartData?: ChartDataPayload;
  mermaidCode?: string;
  feedback?: 'like' | 'dislike' | null;
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: 'pdf' | 'docx' | 'txt' | 'csv' | 'xlsx' | 'image';
  url?: string;
  extractedText?: string;
  summary?: string;
  uploadDate: string;
  parsedData?: any;
}

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'todo' | 'in_progress' | 'completed';
  assignedAgent?: AgentId;
  dueDate?: string;
  createdAt: string;
  tags?: string[];
}

export interface MeetingItem {
  id: string;
  title: string;
  date: string;
  durationMinutes: number;
  attendees: string[];
  transcript?: string;
  summary?: string;
  decisions?: string[];
  actionItems?: { task: string; owner: string; deadline: string }[];
  followUpEmail?: string;
}

export interface ResumeComparison {
  id: string;
  candidateName: string;
  jobTitle: string;
  atsScore: number; // 0 - 100
  matchSummary: string;
  matchedSkills: string[];
  missingSkills: string[];
  experienceYears: number;
  education: string;
  recommendation: 'Strong Hire' | 'Hire' | 'Possible Fit' | 'Not Recommended';
  interviewQuestions: string[];
}

export interface KnowledgeDoc {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
  updatedAt: string;
}

export type AppTheme = 'light' | 'dark' | 'glass' | 'corporate';

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  company: string;
  avatarUrl?: string;
}

export interface SystemStats {
  totalTasksCompleted: number;
  totalDocsProcessed: number;
  totalResearchSessions: number;
  totalAgentsActive: number;
  avgResponseTimeMs: number;
  agentUsageCount: Record<AgentId, number>;
}

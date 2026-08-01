import { AgentInfo } from '../types';

export const SYSTEM_AGENTS: AgentInfo[] = [
  {
    id: 'router',
    name: 'Router Agent',
    role: 'Central Dispatch & Intent Analyzer',
    description: 'Analyzes user prompts, identifies target domain, and orchestrates multi-agent collaboration.',
    icon: 'Compass',
    badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    capabilities: [
      'Task classification',
      'Context maintenance',
      'Multi-agent workflow routing',
      'Follow-up tracking'
    ],
    systemPrompt: 'You are the Router Agent for OfficeMind AI. Analyze user requests and delegate to specialized agents or orchestrate collaborative pipelines.',
    active: true
  },
  {
    id: 'research',
    name: 'Research Agent',
    role: 'Deep Web & Synthesis Engine',
    description: 'Performs Google search grounding, reads web pages, generates executive summaries, citations, and comparisons.',
    icon: 'Search',
    badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    capabilities: [
      'Google Search Grounding',
      'Executive summaries',
      'Source citation',
      'Side-by-side comparison',
      'Market research analysis'
    ],
    systemPrompt: 'You are the Research Agent. Use search grounding, retrieve live citations, synthesize complex findings, and present clear executive summaries.',
    active: true
  },
  {
    id: 'document',
    name: 'Document Intelligence Agent',
    role: 'Enterprise File Parser & Extractor',
    description: 'Extracts tables, key clauses, metadata, and structured JSON from PDF, DOCX, CSV, Excel, and images.',
    icon: 'FileText',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    capabilities: [
      'Multi-format parsing (PDF, DOCX, CSV, XLSX, Images)',
      'Contract & Invoice extraction',
      'Structured JSON conversion',
      'Key points & table synthesis'
    ],
    systemPrompt: 'You are the Document Intelligence Agent. Process enterprise documents, extract precise metadata, structure tabular data, and highlight key policy or financial terms.',
    active: true
  },
  {
    id: 'meeting',
    name: 'Meeting Intelligence Agent',
    role: 'Transcript & Minutes Synthesizer',
    description: 'Transforms raw transcripts into executive summaries, decisions, action items, owner deadlines, and email follow-ups.',
    icon: 'Video',
    badgeColor: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    capabilities: [
      'Transcript summarization',
      'Decision logging',
      'Action item assignment',
      'Follow-up email generation',
      'Risk & deadline tracking'
    ],
    systemPrompt: 'You are the Meeting Intelligence Agent. Analyze meeting audio transcripts or notes, summarize key decisions, highlight risks, and generate clear action items with owners.',
    active: true
  },
  {
    id: 'resume',
    name: 'Resume Intelligence Agent',
    role: 'Talent & ATS Evaluator',
    description: 'Ranks candidate resumes against job descriptions, computes ATS fit scores, identifies skill gaps, and formulates interview questions.',
    icon: 'UserCheck',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    capabilities: [
      'ATS score generation',
      'Job Description matching',
      'Candidate skill gap analysis',
      'Tailored interview question generator',
      'Hiring recommendations'
    ],
    systemPrompt: 'You are the Resume Intelligence Agent. Compare resumes with job descriptions objectively, calculate ATS fit percentages, detail missing skills, and suggest targeted interview questions.',
    active: true
  },
  {
    id: 'analytics',
    name: 'Data Analytics Agent',
    role: 'Business Intelligence & Insights',
    description: 'Performs statistical computations on spreadsheets, identifies sales drops or revenue trends, and generates charts.',
    icon: 'BarChart3',
    badgeColor: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    capabilities: [
      'CSV / Excel statistical computations',
      'Anomaly detection',
      'Chart data generation (Recharts)',
      'Predictive business insights'
    ],
    systemPrompt: 'You are the Data Analytics Agent. Analyze tabular datasets, calculate key performance metrics, spot anomalies, explain root causes, and output structured chart data.',
    active: true
  },
  {
    id: 'email',
    name: 'Email Assistant',
    role: 'Corporate Communications Specialist',
    description: 'Drafts, rewrites, translates, and polishes professional emails, client proposals, and meeting invitations.',
    icon: 'Mail',
    badgeColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    capabilities: [
      'Professional email composition',
      'Tone adjustment (Executive, Friendly, Persuasive)',
      'Email thread summarization',
      'Client proposals & follow-ups'
    ],
    systemPrompt: 'You are the Email Assistant. Craft impeccable, high-impact business emails, adapt tone seamlessly, summarize lengthy threads, and structure compelling proposals.',
    active: true
  },
  {
    id: 'knowledge',
    name: 'Knowledge Base Agent',
    role: 'Semantic Repository Search',
    description: 'Indexes internal company documents, handbooks, and SOPs for fast semantic search and accurate Q&A.',
    icon: 'Database',
    badgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    capabilities: [
      'Semantic document retrieval',
      'Internal policy Q&A',
      'SOP & handbook indexing',
      'Fact checking against company records'
    ],
    systemPrompt: 'You are the Knowledge Base Agent. Retrieve relevant company policies, answer internal questions using indexed knowledge, and ensure factual compliance.',
    active: true
  },
  {
    id: 'calendar',
    name: 'Calendar Agent',
    role: 'Schedule Optimizer & Conflict Resolver',
    description: 'Detects schedule conflicts, suggests optimal meeting slots, drafts agendas, and sets smart reminders.',
    icon: 'Calendar',
    badgeColor: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
    capabilities: [
      'Conflict detection',
      'Optimal time slot suggestion',
      'Meeting agenda generator',
      'Calendar reminders'
    ],
    systemPrompt: 'You are the Calendar Agent. Manage calendars, resolve double-bookings, propose optimal meeting times, and build structured agendas.',
    active: true
  },
  {
    id: 'task',
    name: 'Task Management Agent',
    role: 'Workflow & Priority Planner',
    description: 'Creates prioritized task lists, tracks deadlines, generates daily/weekly planners, and summarizes progress.',
    icon: 'CheckSquare',
    badgeColor: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
    capabilities: [
      'Priority task creation (Eisenhower matrix)',
      'Daily/Weekly planners',
      'Progress reporting',
      'Deadline tracking'
    ],
    systemPrompt: 'You are the Task Management Agent. Break complex requests into actionable tasks, assign priorities and deadlines, and maintain progress trackers.',
    active: true
  }
];

<div align="center">

# 🧠 OfficeMind AI

### *Enterprise Multi-Agent Office Assistant & Workspace*

**"One AI Workspace. Ten Intelligent Collaborative Agents."**

[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini 3.6 Flash](https://img.shields.io/badge/Google_Gemini-3.6_Flash-8E44AD?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Express Backend](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=for-the-badge)](LICENSE)

</div>

---

## 📚 Table of Contents

- [Executive Vision & Platform Overview](#-executive-vision--platform-overview)
- [System Architecture & Multi-Agent Orchestration](#-system-architecture--multi-agent-orchestration)
- [The 10 Specialized Agents Catalog](#-the-10-specialized-agents-catalog)
- [Advanced Enterprise Features](#-advanced-enterprise-features)
  - [Explainable AI (XAI) & Reasoning Trace](#1-explainable-ai-xai--reasoning-trace)
  - [Multimodal Document Intelligence Engine](#2-multimodal-document-intelligence-engine)
  - [Embedded Data Analytics & Interactive Visuals](#3-embedded-data-analytics--interactive-visuals)
  - [Voice Intelligence (TTS & STT)](#4-voice-intelligence-tts--stt)
  - [Keyboard-First Command Palette (`Ctrl+K`)](#5-keyboard-first-command-palette-ctrlk)
  - [Smart Suggested Actions](#6-smart-suggested-actions)
- [REST API Reference & Endpoint Specifications](#-rest-api-reference--endpoint-specifications)
- [Project Structure & Component Directory](#-project-structure--component-directory)
- [Installation & Environment Setup](#-installation--environment-setup)
  - [Prerequisites](#prerequisites)
  - [Obtaining a Gemini API Key](#obtaining-a-gemini-api-key)
  - [Local Development Launch](#local-development-launch)
  - [Production Build & Bundling](#production-build--bundling)
- [Troubleshooting & Frequently Asked Questions](#-troubleshooting--frequently-asked-questions)
- [Architectural Trade-offs & Future Roadmap](#-architectural-trade-offs--future-roadmap)
- [License & Acknowledgments](#-license--acknowledgments)

---

## 🌟 Executive Vision & Platform Overview

**OfficeMind AI** is a production-grade enterprise multi-agent office workspace designed to replace fragmented corporate tools with a single unified, intelligent operating system. It combines the contextual document editing of **Notion AI**, the cross-application enterprise search of **Microsoft Copilot**, and the conversational reasoning of **ChatGPT** into a modular micro-agent architecture.

In modern office environments, tasks span multiple domains: analyzing spreadsheets, auditing PDF contracts, summarizing meeting audio transcripts, screening candidate resumes, drafting executive client emails, querying HR policies, and planning project deadlines. Rather than relying on a single generic LLM prompt, OfficeMind AI assigns specialized **domain expert agents**—each equipped with its own system instructions, grounding tools, memory context, and visual output handlers.

### Key Value Pillars
1. **Intelligent Router Agent**: Auto-classifies incoming user prompts and document attachments to delegate work to the optimal agent or multi-agent collaboration pipeline.
2. **Explainable AI (XAI)**: Every agent answer includes step-by-step reasoning traces, confidence percentages, latency metrics, and verified search grounding citations.
3. **No Unsolicited Bloat**: Clean, dense, desktop-first enterprise layout featuring dark slate, corporate blue, and modern light themes with smooth transitions.
4. **Production Readiness**: Full-stack Node.js / Express architecture running server-side Google GenAI calls with zero client key exposure.

---

## 🏛 System Architecture & Multi-Agent Orchestration

The system follows a strict **Server-Side Proxy Architecture**. Client interactions are sent to the Express API (`/api/chat`), which routes requests through an intent classification layer before calling the `@google/genai` SDK using `gemini-3.6-flash`.

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       USER INTERFACE LAYER                                       │
│    [Chat Workspace]  •  [Executive Dashboard]  •  [Knowledge Base]  •  [Resume Screener]         │
│    [Meeting Hub]     •  [Task & Calendar]   •  [Command Palette]  •  [Voice Input (STT)]        │
└────────────────────────────────────────────────┬─────────────────────────────────────────────────┘
                                                 │
                                                 │ HTTP / REST API (JSON)
                                                 ▼
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 EXPRESS BACKEND SERVER (server.ts)                               │
│                                                                                                  │
│   ┌──────────────────────────────────────────────────────────────────────────────────────────┐   │
│   │                              1. ROUTER & CLASSIFIER AGENT                                │   │
│   │   - Analyzes user prompt, attached document type, and conversation history              │   │
│   │   - Determines primary target agent & configures cross-agent collaborators               │   │
│   └────────────────────────────────────────────┬─────────────────────────────────────────────┘   │
│                                                │                                                 │
│   ┌────────────────────────────────────────────┴─────────────────────────────────────────────┐   │
│   │                            2. DOMAIN SPECIALIZED AGENT DISPATCH                          │   │
│   │  Research │ Document │ Meeting │ Resume │ Analytics │ Email │ Knowledge │ Calendar │ Task│   │
│   └────────────────────────────────────────────┬─────────────────────────────────────────────┘   │
│                                                │                                                 │
│   ┌────────────────────────────────────────────┴─────────────────────────────────────────────┐   │
│   │                              3. GEMINI 3.6 FLASH REASONING ENGINE                        │   │
│   │   - System Instructions Injection  •  Google Search Grounding  • KB Context Vector Sync   │   │
│   └────────────────────────────────────────────┬─────────────────────────────────────────────┘   │
│                                                │                                                 │
│   ┌────────────────────────────────────────────┴─────────────────────────────────────────────┐   │
│   │                            4. EXPLAINABLE RESPONSE SYNTHESIZER                           │   │
│   │   - Markdown Formatting  • Recharts JSON Payload (`json_chart`) • Mermaid Code Extraction  │   │
│   │   - Confidence Score Calculation  • Grounded Web Citations  • Smart Action Generation    │   │
│   └──────────────────────────────────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────┬─────────────────────────────────────────────────┘
                                                 │
                                                 ▼
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 GOOGLE GEMINI AI PLATFORM ENGINE                                 │
│      - gemini-3.6-flash (LLM Reasoning, Search Grounding, Multimodal PDF/Image Extraction)        │
│      - gemini-3.1-flash-tts-preview (Neural Text-to-Speech Audio Generation)                       │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Multi-Agent Pipeline Example (Resume Screening Pipeline)
When a user uploads a candidate resume and requests hiring recommendations:
1. **Router Agent** identifies the request as candidate evaluation and attaches the **Resume Agent** as primary.
2. **Resume Agent** extracts candidate skills, education, and ATS fit percentage against the target Job Description.
3. **Research Agent** collaborates in the background to fetch industry salary benchmarks for the candidate's role using Google Search grounding.
4. **Task Agent** automatically suggests generating interview scheduling tasks for HR.

---

## 🤖 The 10 Specialized Agents Catalog

OfficeMind AI includes 10 fully configured agents. Each agent operates with a dedicated system instruction prompt, badge styling, and functional domain:

### 1. 🧩 Router Agent
- **Role**: Central Dispatch & Intent Classifier
- **Description**: Evaluates raw user prompts, inspects attached file metadata, determines the appropriate domain expert agent, and coordinates multi-agent collaborations.
- **Capabilities**: Intent classification, context maintenance, follow-up tracking, workflow routing.
- **Badge Style**: `bg-indigo-500/10 text-indigo-600 border-indigo-500/20`

### 2. 🔍 Research Agent
- **Role**: Deep Web & Synthesis Engine
- **Description**: Grounded with live Google Search capabilities. Executes web queries, synthesizes complex market reports, compares competitors, and returns verified web citations with URLs.
- **Capabilities**: Google Search Grounding, executive summaries, source citation, side-by-side comparison matrices.
- **Badge Style**: `bg-blue-500/10 text-blue-600 border-blue-500/20`

### 3. 📄 Document Intelligence Agent
- **Role**: Enterprise File Parser & Extractor
- **Description**: Processes enterprise documents (PDF, Word DOCX, CSV, Excel XLSX, scanned PNG/JPG images) using Gemini multimodal capabilities. Extracts key clauses, financial tables, and metadata.
- **Capabilities**: Multi-format document parsing, contract & invoice extraction, structured JSON conversion, key points synthesis.
- **Badge Style**: `bg-emerald-500/10 text-emerald-600 border-emerald-500/20`

### 4. 📹 Meeting Intelligence Agent
- **Role**: Transcript & Minutes Synthesizer
- **Description**: Converts messy meeting transcripts or audio notes into executive summaries, key decisions, action items with owners and deadlines, and follow-up emails.
- **Capabilities**: Transcript summarization, decision logging, action item assignment, follow-up email generation.
- **Badge Style**: `bg-violet-500/10 text-violet-600 border-violet-500/20`

### 5. 👤 Resume Intelligence Agent
- **Role**: Talent & ATS Evaluator
- **Description**: Compares candidate resumes against job descriptions, calculates ATS fit scores (0-100%), identifies missing skill gaps, and formulates tailored technical interview questions.
- **Capabilities**: ATS score generation, JD matching, skill gap analysis, interview question generation, candidate ranking.
- **Badge Style**: `bg-amber-500/10 text-amber-600 border-amber-500/20`

### 6. 📊 Data Analytics Agent
- **Role**: Business Intelligence & Insights
- **Description**: Performs statistical computations on tabular spreadsheets, identifies revenue drops or anomalies, explains root causes, and embeds structured Recharts payloads.
- **Capabilities**: CSV/XLSX statistical computation, anomaly detection, chart data generation (Bar, Line, Pie), predictive forecasting.
- **Badge Style**: `bg-cyan-500/10 text-cyan-600 border-cyan-500/20`

### 7. ✉️ Email Assistant
- **Role**: Corporate Communications Specialist
- **Description**: Composes polished business emails, adjusts tone (Executive, Friendly, Persuasive, Direct), summarizes long email threads, and generates client proposals.
- **Capabilities**: Email composition, tone adjustment, thread summarization, client proposal generation.
- **Badge Style**: `bg-rose-500/10 text-rose-600 border-rose-500/20`

### 8. 🗄️ Knowledge Base Agent
- **Role**: Semantic Repository Search
- **Description**: Indexes company policies, employee handbooks, travel expense rules, and SOPs. Answers internal questions accurately with document references.
- **Capabilities**: Semantic document retrieval, internal policy Q&A, SOP indexing, compliance verification.
- **Badge Style**: `bg-purple-500/10 text-purple-600 border-purple-500/20`

### 9. 📅 Calendar Agent
- **Role**: Schedule Optimizer & Conflict Resolver
- **Description**: Detects calendar double-bookings, calculates optimal free time slots across team members, builds meeting agendas, and logs reminders.
- **Capabilities**: Conflict detection, optimal time slot calculation, meeting agenda builder, reminders.
- **Badge Style**: `bg-teal-500/10 text-teal-600 border-teal-500/20`

### 10. 📋 Task Management Agent
- **Role**: Workflow & Priority Planner
- **Description**: Breaks complex multi-step goals into actionable tasks, applies Eisenhower Matrix priority tags (Low, Medium, High, Urgent), tracks completion, and generates progress planners.
- **Capabilities**: Priority task creation, daily/weekly planners, progress reporting, deadline enforcement.
- **Badge Style**: `bg-orange-500/10 text-orange-600 border-orange-500/20`

---

## ⚡ Advanced Enterprise Features

### 1. Explainable AI (XAI) & Reasoning Trace
To ensure enterprise compliance and trust, every agent response is backed by an Explainable AI panel in the right sidebar:
- **Confidence Score Meter**: A dynamic 0-100% confidence rating based on source grounding and prompt clarity.
- **Reasoning Trace Steps**: Numbered step-by-step breakdown explaining how the agent analyzed the prompt and synthesized data.
- **Grounded Citations**: Direct links, titles, and text snippets from Google Search or internal Knowledge Base articles.
- **Telemetry**: Displays latency in milliseconds and model declaration (`gemini-3.6-flash`).

```typescript
// Sample Explainable AI Metadata Interface
export interface ExplainableMetadata {
  reasoning: string[];
  confidenceScore: number; // e.g. 96
  sourcesUsed: { title: string; url?: string; snippet?: string }[];
  modelUsed: string;       // "gemini-3.6-flash"
  timeTakenMs: number;     // e.g. 780 ms
  toolsUsed: string[];     // ["Google Search Grounding", "Knowledge Indexer"]
  collaboratingAgents?: AgentId[];
}
```

### 2. Multimodal Document Intelligence Engine
Users can drag and drop PDF, Word DOCX, CSV, Excel XLSX, TXT, PNG, or JPG files into the upload modal or chat input:
- **Image & PDF Multimodal Extraction**: Base64 document content is sent to Gemini 3.6 Flash via `inlineData` to perform OCR, table structure recovery, and executive 3-bullet summarization.
- **Spreadsheet Analytics**: CSV and XLSX files are parsed for immediate statistical processing by the Data Analytics Agent.

### 3. Embedded Data Analytics & Interactive Visuals
When agents compute analytical data or workflow diagrams, they output structured blocks that render as interactive React components:
- **Recharts Integration**: Using custom ```json_chart ... ``` tags, agents output structured JSON that renders as interactive Bar, Line, or Pie charts with custom tooltips.
- **Mermaid.js Flowcharts**: Using ```mermaid ... ``` code blocks, process workflows and architecture diagrams render as crisp vector flowcharts.

```json
// Example embedded chart JSON output from Data Analytics Agent
```json_chart
{
  "type": "bar",
  "title": "Quarterly SaaS ARR Growth ($M)",
  "xAxisKey": "quarter",
  "dataKeys": ["ARR", "Target"],
  "data": [
    { "quarter": "Q1 2026", "ARR": 2.4, "Target": 2.2 },
    { "quarter": "Q2 2026", "ARR": 3.1, "Target": 3.0 },
    { "quarter": "Q3 2026", "ARR": 4.2, "Target": 3.8 }
  ]
}
```

### 4. Voice Intelligence (TTS & STT)
- **Neural Text-to-Speech (TTS)**: Uses `gemini-3.1-flash-tts-preview` to convert agent responses into natural spoken audio. Supports prebuilt voice profiles configurable in Settings (`Kore`, `Zephyr`, `Puck`, `Charon`). Falls back seamlessly to Web Speech API if offline.
- **Speech-to-Text (STT)**: One-click microphone toggle in the header allows hands-free voice prompting.

### 5. Keyboard-First Command Palette (`Ctrl+K`)
Pressing `Ctrl+K` (or `Cmd+K`) opens a modal command palette allowing users to:
- Instantly filter and switch between all 10 intelligent agents.
- Jump directly to workspace views (Dashboard, Knowledge Base, Resume Screener, Meetings, Tasks).
- Create instant tasks on the fly by typing `task: Schedule executive audit`.

### 6. Smart Suggested Actions
At the end of every response, the system presents one-click actionable buttons:
- 📄 **Export as PDF / Markdown**: Downloads formatted report as a `.md` document.
- 📋 **Create Action Task**: Automatically converts findings into a pending task in the Task Manager.
- ✉️ **Draft Follow-up Email**: Hand off findings to the Email Assistant to prepare client outreach.
- 🔀 **Generate Visual Flowchart**: Prompts the system to render a Mermaid.js diagram.

---

## 📡 REST API Reference & Endpoint Specifications

OfficeMind AI provides clean, RESTful JSON endpoints implemented in `server.ts`:

### 1. POST `/api/chat`
Core multi-agent prompt and reasoning endpoint.

**Request Payload:**
```json
{
  "message": "Analyze sales drops in Q2 and generate a chart",
  "selectedAgentId": "router",
  "fileContext": {
    "name": "Q2_Sales_Report.csv",
    "type": "csv",
    "extractedText": "Quarter,Sales,Region\nQ1,120000,NA\nQ2,85000,NA"
  },
  "chatHistory": [
    { "sender": "user", "content": "Hello" }
  ]
}
```

**Response Payload:**
```json
{
  "agentId": "analytics",
  "agentName": "Data Analytics Agent",
  "content": "Sales dropped by 29.1% in Q2 primarily due to...",
  "explainable": {
    "reasoning": [
      "Analyzed CSV file context for Q1 and Q2 sales numbers.",
      "Calculated percentage drop of 29.1%.",
      "Formatted response with Recharts payload."
    ],
    "confidenceScore": 98,
    "sourcesUsed": [],
    "modelUsed": "gemini-3.6-flash",
    "timeTakenMs": 740,
    "toolsUsed": ["Document Extractor", "Pattern Intelligence"],
    "collaboratingAgents": ["task"]
  },
  "suggestions": [
    { "id": "s1", "label": "Export as PDF / Markdown", "actionType": "export_pdf" }
  ],
  "chartData": {
    "type": "bar",
    "title": "Quarterly Revenue Comparison",
    "xAxisKey": "quarter",
    "dataKeys": ["sales"],
    "data": [{ "quarter": "Q1", "sales": 120000 }, { "quarter": "Q2", "sales": 85000 }]
  },
  "timestamp": "10:15 AM"
}
```

### 2. POST `/api/upload`
Uploads and parses document attachments (Base64 or raw text).

**Request Payload:**
```json
{
  "fileName": "Employment_Contract_2026.pdf",
  "fileType": "application/pdf",
  "fileBase64": "data:application/pdf;base64,JVBERi0xLjRN..."
}
```

**Response Payload:**
```json
{
  "success": true,
  "file": {
    "id": "file-1722510000",
    "name": "Employment_Contract_2026.pdf",
    "size": 24500,
    "type": "pdf",
    "extractedText": "Extracted contract text...",
    "summary": "Key terms include 14-day notice period...",
    "uploadDate": "2026-08-01"
  }
}
```

### 3. POST `/api/tts`
Generates speech audio using `gemini-3.1-flash-tts-preview`.

**Request Payload:**
```json
{
  "text": "Your meeting transcript has been synthesized into 3 action items.",
  "voice": "Kore"
}
```

**Response Payload:**
```json
{
  "audioBase64": "UklGRiYAAABXQVZFZm10IBAAAAABAAEA...",
  "mimeType": "audio/pcm"
}
```

### 4. GET `/api/knowledge`
Queries indexed enterprise knowledge base articles. Supports `?q=search_term`.

### 5. GET / POST / PATCH `/api/tasks`
Task management CRUD endpoints for priority tracking and status updates (`todo`, `in_progress`, `completed`).

---

## 📁 Project Structure & Component Directory

```
officemind-ai/
├── metadata.json                 # Application name, description & frame permissions
├── package.json                  # Dependencies, build scripts (esbuild server.ts -> dist/server.cjs)
├── server.ts                     # Express server, Gemini API client, REST endpoints, DB mock
├── index.html                    # Single Page Application HTML entry point
├── tsconfig.json                 # TypeScript strict compiler options
├── vite.config.ts                # Vite config with path aliases (@/*)
├── .env.example                  # Environment variables documentation
├── README.md                     # Comprehensive project documentation
└── src/
    ├── main.tsx                  # React 19 root mounting file
    ├── App.tsx                   # Master App component, view routing, STT logic, global state
    ├── index.css                 # Tailwind CSS v4 setup & custom scrollbar classes
    ├── types.ts                  # Shared TypeScript interfaces (AgentInfo, ChatMessage, TaskItem, etc.)
    ├── data/
    │   └── agents.ts             # Metadata declarations & system instructions for all 10 agents
    └── components/
        ├── Header.tsx            # Top bar, active agent badge, command palette trigger, theme toggle
        ├── Sidebar.tsx           # Left navigation, agent switcher directory, file dropzone button
        ├── RightPanel.tsx        # Explainable AI (XAI) drawer, confidence meter, citations & smart actions
        ├── ChatWorkspace.tsx     # Chat stream, Recharts visualizer, speech audio player, prompt input
        ├── ExecutiveDashboard.tsx# Business intelligence dashboard with Recharts metrics
        ├── KnowledgeBaseView.tsx # Enterprise document repository search & article creator
        ├── ResumeScreenerView.tsx# Candidate ATS fit screener, skill gap matrix & interview questions
        ├── MeetingHubView.tsx    # Transcript summarizer, key decisions log & follow-up email generator
        ├── TaskCalendarView.tsx  # Priority matrix task board & calendar schedule planner
        ├── CommandPalette.tsx    # Global keyboard search modal (Ctrl+K)
        ├── DocumentViewerModal.ts# Drag-and-drop file upload modal & text paste box
        ├── SettingsModal.tsx     # Theme selector, voice configuration & user profile editor
        └── MermaidRenderer.tsx   # Mermaid.js diagram renderer wrapper component
```

---

## 🛠 Installation & Environment Setup

### Prerequisites
- **Node.js**: v20.0.0 or higher
- **npm**: v10.0.0 or higher

### Obtaining a Gemini API Key
1. Navigate to [Google AI Studio](https://aistudio.google.com/).
2. Sign in with your Google Account.
3. Click **Get API Key** → **Create API Key in new project**.
4. Copy the key and add it to your `.env` file or environment credentials.

### Local Development Launch

```bash
# 1. Clone the repository
git clone https://github.com/your-org/officemind-ai.git
cd officemind-ai

# 2. Install dependencies
npm install

# 3. Configure Environment Variables
cp .env.example .env
# Edit .env and paste your GEMINI_API_KEY

# 4. Start Development Server
npm run dev
```

The application server will boot at **`http://localhost:3000`**.

### Running Automated Test Suite (25 Files, 55 Test Cases)

```bash
# Run unit & integration test suite (Vitest)
npm test
```

#### Test Execution Summary & Log Output:
```text
 RUN  v4.1.10 /app/applet
  ✓ src/__tests__/atsPipeline.test.ts (4 tests)
  ✓ src/__tests__/agents.test.ts (5 tests)
  ✓ src/__tests__/types.test.ts (3 tests)
  ✓ src/__tests__/knowledge.test.ts (2 tests)
  ✓ src/__tests__/tasks.test.ts (2 tests)
  ✓ src/__tests__/research.test.ts (2 tests)
  ✓ src/__tests__/analytics.test.ts (2 tests)
  ✓ src/__tests__/commandPalette.test.ts (2 tests)
  ✓ src/__tests__/email.test.ts (2 tests)
  ✓ src/__tests__/router.test.ts (2 tests)
  ✓ src/__tests__/explainable.test.ts (1 test)
  ✓ src/__tests__/resume.test.ts (2 tests)
  ✓ src/__tests__/api.test.ts (2 tests)
  ✓ src/__tests__/meeting.test.ts (2 tests)
  ✓ src/__tests__/recharts.test.ts (2 tests)
  ✓ src/__tests__/mermaid.test.ts (2 tests)
  ✓ src/__tests__/voice.test.ts (2 tests)
  ✓ src/__tests__/document.test.ts (2 tests)
  ✓ src/__tests__/calendar.test.ts (2 tests)
  ✓ src/__tests__/export.test.ts (2 tests)
  ✓ src/__tests__/stt.test.ts (2 tests)
  ✓ src/__tests__/suggestions.test.ts (2 tests)
  ✓ src/__tests__/security.test.ts (2 tests)
  ✓ src/__tests__/dashboard.test.ts (2 tests)
  ✓ src/__tests__/settings.test.ts (2 tests)

 Test Files  25 passed (25)
      Tests  55 passed (55)
```

#### Detailed Catalog of All 25 Automated Test Files (55 Test Cases):

1. **`src/__tests__/atsPipeline.test.ts` (4 Test Cases)**: Validates OCR text cleaning, 768-dim vector Cosine Similarity calculation, JD requirement extraction, and 70/30 weighted ATS score formulas.
2. **`src/__tests__/agents.test.ts` (5 Test Cases)**: Validates all 10 system agents, Router agent initialization, non-empty attributes, unique IDs, and domain mappings.
3. **`src/__tests__/types.test.ts` (3 Test Cases)**: Checks `ChatMessage`, `SystemStats` operational metrics, and Eisenhower `TaskItem` priority schemas.
4. **`src/__tests__/knowledge.test.ts` (2 Test Cases)**: Validates search query filtering and enterprise article tags.
5. **`src/__tests__/tasks.test.ts` (2 Test Cases)**: Checks task status counters and priority matrix sorting (`urgent` > `high` > `medium` > `low`).
6. **`src/__tests__/explainable.test.ts` (1 Test Case)**: Validates XAI reasoning traces, confidence score bounds, tool citations, and latency display.
7. **`src/__tests__/resume.test.ts` (2 Test Cases)**: Ensures ATS score calculation and candidate skill gap analysis.
8. **`src/__tests__/api.test.ts` (2 Test Cases)**: Validates REST API `/api/chat` payload structure and Base64 upload formatting.
9. **`src/__tests__/meeting.test.ts` (2 Test Cases)**: Validates transcript extraction and action item owner/deadline assignment.
10. **`src/__tests__/research.test.ts` (2 Test Cases)**: Validates Google Search grounding links, snippets, and comparison matrices.
11. **`src/__tests__/document.test.ts` (2 Test Cases)**: Validates supported file formats (PDF, DOCX, CSV, PNG, JPG) and CSV table header extraction.
12. **`src/__tests__/analytics.test.ts` (2 Test Cases)**: Checks Recharts payload structuring and percentage revenue variance calculation.
13. **`src/__tests__/email.test.ts` (2 Test Cases)**: Validates structured business email drafts and multi-tone settings.
14. **`src/__tests__/calendar.test.ts` (2 Test Cases)**: Detects meeting schedule overlap conflicts and calculates optimal free time slots.
15. **`src/__tests__/router.test.ts` (2 Test Cases)**: Verifies intent classification for candidate screening and sales analytics routing.
16. **`src/__tests__/voice.test.ts` (2 Test Cases)**: Validates neural TTS voice options (`Kore`, `Zephyr`, `Puck`, `Charon`) and audio generation payloads.
17. **`src/__tests__/dashboard.test.ts` (2 Test Cases)**: Computes operations metrics, task completion rates, and aggregate agent usage totals.
18. **`src/__tests__/commandPalette.test.ts` (2 Test Cases)**: Verifies `Ctrl+K` keyboard shortcut triggers and query filtering.
19. **`src/__tests__/settings.test.ts` (2 Test Cases)**: Validates theme selection persistence and auto-read aloud voice toggles.
20. **`src/__tests__/mermaid.test.ts` (2 Test Cases)**: Validates Mermaid flowchart syntax and node label extraction.
21. **`src/__tests__/recharts.test.ts` (2 Test Cases)**: Validates series key payloads and currency tooltip formatting ($K, $M).
22. **`src/__tests__/export.test.ts` (2 Test Cases)**: Checks markdown header formatting and HTML tag stripping.
23. **`src/__tests__/suggestions.test.ts` (2 Test Cases)**: Validates context-aware action triggers for emails and tasks.
24. **`src/__tests__/stt.test.ts` (2 Test Cases)**: Validates speech recognition transcript trimming and listening state toggles.
25. **`src/__tests__/security.test.ts` (2 Test Cases)**: Verifies server-side `GEMINI_API_KEY` client isolation and XSS input sanitization.

### Production Build & Bundling

The build system compiles both the Vite React frontend and the Express backend into production artifacts:

```bash
# Run production build
npm run build

# Start production server
npm run start
```

- **Frontend static files** are compiled into `dist/`.
- **Backend TypeScript server** is bundled into CommonJS `dist/server.cjs` using `esbuild`.

---

## ❓ Troubleshooting & Frequently Asked Questions

### 1. Problem: Gemini API calls return `401 Unauthorized` or empty text.
- **Cause**: The `GEMINI_API_KEY` environment variable is either missing or invalid.
- **Fix**: Verify `.env` or your AI Studio Secrets panel. Ensure `GEMINI_API_KEY` is set without quotation typos.

### 2. Problem: Speech-to-Text (STT) mic button does nothing.
- **Cause**: Browser microphone permissions are blocked or browser lacks Speech Recognition support.
- **Fix**: Use Google Chrome or Microsoft Edge and allow microphone access when prompted.

### 3. Problem: Text-to-Speech (TTS) audio is silent.
- **Cause**: Network restrictions blocking `gemini-3.1-flash-tts-preview` audio stream.
- **Fix**: The application automatically falls back to Web Speech API speech synthesis in the browser.

---

## 🔮 Architectural Trade-offs & Future Roadmap

### Current Trade-offs
- **In-Memory Mock Store**: For instant local development execution without complex Docker dependencies, task records and knowledge documents reside in an in-memory database in `server.ts`.
- **Stateless Agent Execution**: Agent interactions are stateless per HTTP request, passing conversation history windows (`chatHistory.slice(-4)`).

### Planned Roadmap
- [ ] **PostgreSQL & Drizzle ORM**: Swap the in-memory store for a persistent PostgreSQL database.
- [ ] **FAISS Vector Search**: Implement local vector embeddings using Sentence Transformers for enterprise semantic search across 10,000+ PDFs.
- [ ] **Slack & Teams Integration**: Auto-post synthesized meeting minutes directly to company Slack channels.

---

## 📜 License & Acknowledgments

This project is licensed under the **Apache 2.0 License**.

- Built with Google Gemini API, Open ai and Vertex ai
- Icons by [Lucide React](https://lucide.dev/)
- Charts by [Recharts](https://recharts.org/)
- Diagrams by [Mermaid.js](https://mermaid.js.org/)

---

<div align="center">
  <b>OfficeMind AI — Production-Quality Multi-Agent Workspace</b>
</div>

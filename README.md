<div align="center">

# 🧠 OfficeMind AI

### *Enterprise Multi-Agent Office Assistant*

**"One AI Workspace. Multiple Intelligent Agents."**

[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Gemini 3.6 Flash](https://img.shields.io/badge/Google_Gemini-3.6_Flash-8E44AD?logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Express Backend](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

</div>

---

## 📋 Executive Overview

**OfficeMind AI** is a production-quality, enterprise-grade AI Workspace that unites 10 specialized intelligent agents into a cohesive office operating system. Designed to mirror the combined power of **Microsoft Copilot**, **Notion AI**, and **ChatGPT**, OfficeMind AI orchestrates complex multi-agent workflows, parses enterprise documents, analyzes business data, synthesizes meeting minutes, ranks job candidates, and enforces team tasks with full Explainable AI traceability.

---

## 🏛 Core System Architecture

OfficeMind AI uses a **Server-Side Agent Orchestrator** powered by Google Gemini 3.6 Flash and `@google/genai`. All requests pass through an intent classification router before dispatching to specialized agents or multi-agent pipelines.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                       USER QUERY                                       │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │
                                            ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        ROUTER AGENT (Central Dispatch Engine)                          │
│         - Analyzes intent, keywords, attached document types, and session state        │
│         - Determines primary domain agent & configures cross-agent collaborators       │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │
         ┌──────────────────────────────────┼──────────────────────────────────┐
         ▼                                  ▼                                  ▼
┌──────────────────┐               ┌──────────────────┐               ┌──────────────────┐
│  RESEARCH AGENT  │               │ DOCUMENT AGENT   │               │ MEETING AGENT    │
│  - Web Grounding │               │ - PDF/Word/Excel │               │ - Transcripts    │
│  - Citations     │               │ - Extract Tables │               │ - Action Items   │
└────────┬─────────┘               └────────┬─────────┘               └────────┬─────────┘
         │                                  │                                  │
         └──────────────────────────────────┼──────────────────────────────────┘
                                            │
                                            ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        SERVER LLM REASONING & TOOL EXECUTION                           │
│        - Google Search Grounding  •  Multimodal Gemini Extraction  • KB Search        │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │
                                            ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                       EXPLAINABLE AI & INSIGHTS RESPONSE ENGINE                        │
│ - Markdown Output  •  Confidence Score %  •  Reasoning Steps  • Grounded Sources       │
│ - Recharts Analytics Data  • Mermaid Flowcharts  • Smart Suggested Actions             │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🤖 The 10 Specialized Agents

| Icon | Agent Name | Role | Key Capabilities & Functionality |
| :---: | :--- | :--- | :--- |
| 🧩 | **Router Agent** | Central Dispatch | Classifies incoming intent, maintains session context, auto-routes queries, and orchestrates multi-agent collaboration. |
| 🔍 | **Research Agent** | Deep Web Synthesis | Live Google Search grounding, verified web citations, side-by-side competitor matrices, and executive summaries. |
| 📄 | **Document Intelligence** | File Extraction | Extracts text, key clauses, financial tables, and structured metadata from PDF, DOCX, CSV, Excel, and scanned images. |
| 📹 | **Meeting Intelligence** | Transcript Analysis | Converts raw transcripts into executive summaries, key decisions, action items with owners/deadlines, and follow-up emails. |
| 👤 | **Resume Intelligence** | ATS Talent Evaluator | Calculates candidate ATS fit scores against job descriptions, identifies skill gaps, ranks talent, and formulates interview questions. |
| 📊 | **Data Analytics Agent** | Business Insights | Computes statistical metrics on spreadsheets, identifies revenue drops/anomalies, and returns formatted Recharts payloads. |
| ✉️ | **Email Assistant** | Corporate Comms | Drafts high-impact business emails, adjusts tone (Executive, Friendly, Persuasive), summarizes threads, and structures proposals. |
| 🗄️ | **Knowledge Base Agent** | Repository Q&A | Indexes internal company policies, handbooks, and SOPs for fast semantic retrieval and compliance verification. |
| 📅 | **Calendar Agent** | Schedule Optimizer | Detects meeting double-bookings, proposes optimal free time slots, drafts structured meeting agendas, and logs reminders. |
| 📋 | **Task Management** | Priority Planner | Generates prioritized task lists (Eisenhower Matrix), assigns agent owners, tracks progress, and outputs planner reports. |

---

## ⚡ Advanced Enterprise Features

### 🛡️ 1. Explainable AI (XAI) Traceability
Every agent response provides complete visual transparency in the right-hand panel:
- **Confidence Score**: Real-time percentage score (90%+ accuracy).
- **LLM Reasoning Steps**: Step-by-step trace showing how the answer was computed.
- **Grounded Citations**: Direct links and title cards for verified web and document sources.
- **Latency & Model**: Execution time in milliseconds and model declaration (`gemini-3.6-flash`).

### ⚡ 2. Smart Suggested Actions
After each query, the assistant generates context-aware one-click shortcuts:
- **Export as PDF / Markdown**: Download clean markdown reports.
- **Create Action Task**: Instantly convert key findings into tracked tasks in the Task Planner.
- **Draft Follow-up Email**: Hand off output to the Email Assistant for drafting.
- **Generate Visual Flowchart**: Produce a visual process map using Mermaid.js.

### 📊 3. Interactive Data Analytics & Diagrams
- **Recharts Integration**: Dynamic Bar, Line, Pie, and Area charts rendered inline for sales, usage, and revenue metrics.
- **Mermaid Flowcharts**: Automatic diagram generation for workflow architecture and process flows.

### 🎙️ 4. Voice Intelligence (TTS & STT)
- **Text-to-Speech (TTS)**: Leverages `gemini-3.1-flash-tts-preview` with custom prebuilt voice configs (`Kore`, `Zephyr`, `Puck`, `Charon`).
- **Speech-to-Text (STT)**: Real-time browser speech recognition for hands-free voice input.

### ⌨️ 5. Command Palette (`Ctrl+K`)
Global keyboard overlay for fast agent activation, workspace view navigation, and instant task creation (`task: Buy server domain`).

---

## 📂 Project Directory Structure

```
officemind-ai/
├── metadata.json                 # Applet name, description & frame permissions
├── package.json                  # Dependencies & production build/start scripts
├── server.ts                     # Express backend entry point & Gemini API proxy
├── index.html                    # Single-Page Application entry point
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite frontend bundler configuration
├── .env.example                  # Required environment variables template
├── README.md                     # Comprehensive project documentation
└── src/
    ├── main.tsx                  # React 19 root bootstrap
    ├── App.tsx                   # Main layout container & global state manager
    ├── index.css                 # Tailwind CSS v4 directives & theme styles
    ├── types.ts                  # Shared TypeScript interfaces & models
    ├── data/
    │   └── agents.ts             # 10 Agent metadata definitions & system prompts
    └── components/
        ├── Header.tsx            # Navigation header, voice toggle, theme picker
        ├── Sidebar.tsx           # Left drawer, agent list, workspace view picker
        ├── RightPanel.tsx        # Explainable AI, citations, and smart actions panel
        ├── ChatWorkspace.tsx     # Multi-agent chat stream, chart & diagram renderer
        ├── ExecutiveDashboard.tsx# Operations analytics dashboard with Recharts
        ├── KnowledgeBaseView.tsx # Policy repository search & article creator
        ├── ResumeScreenerView.tsx# ATS resume evaluator & candidate leaderboard
        ├── MeetingHubView.tsx    # Transcript synthesizer & action item manager
        ├── TaskCalendarView.tsx  # Task manager & calendar scheduler
        ├── CommandPalette.tsx    # Keyboard search overlay (Ctrl+K)
        ├── DocumentViewerModal.ts# File dropzone & multimodal text extractor
        ├── SettingsModal.tsx     # System settings, voice picker & user profile
        └── MermaidRenderer.tsx   # Mermaid.js diagram renderer component
```

---

## 🔑 Environment Variables & Setup

Create a `.env` file in the root directory (or configure via your platform Secrets panel):

```env
# GEMINI_API_KEY: Required for Gemini AI API calls.
# Obtain key from Google AI Studio (https://aistudio.google.com/app/apikey)
GEMINI_API_KEY="your_actual_gemini_api_key_here"

# APP_URL: Optional host URL
APP_URL="http://localhost:3000"
```

### How to Obtain a Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com/).
2. Sign in with your Google Account.
3. Click **Get API Key** → **Create API Key in new project**.
4. Copy the key and insert it as `GEMINI_API_KEY` in your environment variables.

---

## 💻 Local Installation & Execution

### Prerequisites
- **Node.js**: v20.0.0 or higher
- **npm**: v10.0.0 or higher

### Step-by-Step Launch

```bash
# 1. Clone or extract the repository
cd officemind-ai

# 2. Install dependencies
npm install

# 3. Build application bundle (Verifies TypeScript & bundling)
npm run build

# 4. Start Development Server
npm run dev
# The application will start at http://localhost:3000
```

---

## 🛠 Tech Stack Summary

- **Frontend Framework**: React 19, TypeScript
- **Styling & UI**: Tailwind CSS v4, Lucide React Icons
- **Backend Service**: Express 4, Node.js (`tsx` runtime)
- **AI Core**: `@google/genai` SDK (`gemini-3.6-flash`, `gemini-3.1-flash-tts-preview`)
- **Data Visualizations**: Recharts, Mermaid.js
- **Document Processing**: Multimodal Gemini Extractor, PapaParse CSV, XLSX, Mammoth

---

## 🔮 Future Roadmap & Trade-offs

### Current Architectural Trade-offs
- **In-Memory Store**: Development state (tasks, knowledge articles) is stored in-memory on the Express server. In production, this seamlessly connects to PostgreSQL or Cloud SQL.
- **Search Grounding**: Web search relies on native Google Search Grounding inside Gemini 3.6 Flash.

### Planned Enhancements
- [ ] **Vector Database Indexing**: Integrate FAISS / Pinecone for multi-thousand document vector search.
- [ ] **PostgreSQL Persistence**: Connect Drizzle ORM to Cloud SQL for persistent multi-tenant organization storage.
- [ ] **Slack / Microsoft Teams Plugin**: Direct webhooks for sending synthesized meeting minutes straight to channel feeds.

---

## 📄 License

Distributed under the Apache 2.0 License. See `LICENSE` for details.

---

<div align="center">
  <b>Built for Production by Enterprise AI Engineers</b>
</div>

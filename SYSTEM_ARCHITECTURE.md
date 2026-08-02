# System Architecture: Hybrid AI Resume Screening Engine

## Overview
The **OfficeMind AI Hybrid ATS Platform** combines deterministic natural language processing (NLP), vector space semantic embeddings, structured entity parsing, and Explainable AI (XAI) powered by Gemini 3.6 Flash.

---

## 1. High-Level Architecture Diagram

```
[ Candidate Resume ] ──┐
  (PDF, DOCX, TXT)     │
                       ▼
            [ OCR / Text Cleaner ]
                       │
                       ▼
            [ AI Resume Parser ] ──► Extracted Structured Resume JSON
                       │            (Contact, Skills, Exp, Edu, Projects, Certs)
                       │
[ Job Description ] ───┼────────────────────────────────────────┐
  (Text / PDF)         │                                        │
                       ▼                                        ▼
             [ Job Req Extractor ]                     [ Embedding Engine ]
            (Skills, Min Exp, Edu)               (gemini-embedding-2-preview)
                       │                                        │
                       ├─────────────────┐                      │ 768-Dim Dense Vectors
                       ▼                 ▼                      ▼
             [ Skill Match Engine ]  [ Experience Scorer ]  [ Cosine Similarity ]
                (Exact / Synonyms)   (Years Ratio, Domain)     (0.0 - 1.0 Vector Space)
                       │                 │                      │
                       └─────────────────┼──────────────────────┘
                                         ▼
                            [ Weighted ATS Engine ]
                    40% Skills | 30% Exp | 15% Edu | 15% Proj
                                         │
                                         ▼
                            [ Deterministic ATS Score ]
                                 (0 - 100 Scale)
                                         │
                                         ▼
                             [ Explainable AI Engine ]
                               (Gemini 3.6 Flash)
                                         │
                                         ▼
                        [ Enterprise Recruiter Report ]
                   (Breakdown, Risk Factors, XAI Audit)
```

---

## 2. ATS Screening Pipeline Breakdown

### Phase 1: Ingestion & Text Normalization
- **Cleaner (`cleanResumeText`)**: Strips non-printable ASCII noise, standardizes whitespace, normalizes line breaks, and sanitizes dangerous scripts.

### Phase 2: Structured Entity Extraction
- **Resume Parser (`parseResumeWithAI`)**: Uses Gemini 3.6 Flash with strict JSON mode to extract structured objects containing contact information, technical skills, soft skills, tools, work history, education degrees, certifications, and total calculated experience years.

### Phase 3: Vector Embedding & Cosine Similarity
- **Dense Vector Embeddings**: Generates 768-dimensional dense vector embeddings for both candidate resume content and job description requirements using `gemini-embedding-2-preview`.
- **Mathematical Cosine Similarity**:
  $$\text{Cosine Similarity} = \frac{\mathbf{A} \cdot \mathbf{B}}{\|\mathbf{A}\| \|\mathbf{B}\|}$$

### Phase 4: Deterministic Weighted ATS Scoring
The final score is mathematically calculated—**never guessed by an LLM**:
$$\text{Score}_{\text{ATS}} = 0.70 \times \text{Score}_{\text{Deterministic}} + 0.30 \times (\text{Similarity}_{\text{Cosine}} \times 100)$$

Where Deterministic Sub-score is composed of:
- **Skill Match (40%)**: Ratio of required skills present in candidate profile.
- **Experience Match (30%)**: Years of experience vs required minimum.
- **Education Level (15%)**: Master's/Ph.D. (100%), Bachelor's (88%), Baseline (70%).
- **Projects & Certifications (15%)**: Quantity and relevance of candidate projects & certifications.

### Phase 5: Explainable AI (XAI) Recruiter Reporting
- **Gemini 3.6 Flash**: Receives the pre-computed mathematical score, component breakdowns, matched skills, and missing skills. It generates qualitative recruiter summaries, strengths, risk factors, targeted interview questions, and candidate optimization recommendations.

---

## 3. Technology Stack & Component Map

| Component | Technology / Library | Purpose |
|---|---|---|
| **Frontend UI** | React 18, TypeScript, Tailwind CSS, Lucide Icons | Responsive recruiter dashboard |
| **Backend Server** | Node.js, Express, ESBuild CJS Bundle | Production application server |
| **LLM Engine** | `@google/genai` (Gemini 3.6 Flash) | Structured entity parsing & XAI explanation |
| **Embedding Engine** | `gemini-embedding-2-preview` (768-dim) | High-dimensional semantic vector search |
| **Testing Suite** | Vitest (25 Test Files, 55 Test Cases) | Automated unit & integration test coverage |

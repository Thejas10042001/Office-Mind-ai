# Model Card: Gemini 3.6 Flash & Gemini Embedding 2 Preview

## Model Details

- **Primary Reasoning Model**: `gemini-3.6-flash`
- **Primary Embedding Model**: `gemini-embedding-2-preview`
- **Developer**: Google DeepMind
- **SDK**: `@google/genai` (TypeScript SDK v0.1.1+)
- **Application Context**: OfficeMind AI Resume Screening Platform

---

## Model Roles & Responsibilities

### 1. `gemini-3.6-flash` (Structured Entity Extraction & Explainable AI)
- **Role**:
  1. Parse unstructured resume text into validated JSON entity structures (`ExtractedResume`).
  2. Generate qualitative recruiter summaries, interview questions, risk factors, and resume optimization tips based on deterministic ATS scores.
- **Configuration**:
  - `responseMimeType: "application/json"` enforced for strict JSON outputs.
  - Temperature: System default (low variance for analytical tasks).

### 2. `gemini-embedding-2-preview` (Vector Space Semantic Similarity)
- **Role**:
  1. Convert job description requirements and candidate resumes into 768-dimensional dense floating-point vector representations.
  2. Calculate Cosine Similarity to capture semantic nuance beyond literal keyword matching (e.g., mapping "K8s" to "Kubernetes").
- **Output Dimensions**: 768 floating-point values per text payload.

---

## Deterministic Scoring Guardrails

To eliminate AI hallucinations and temperature variance:
- **Rule**: `gemini-3.6-flash` is strictly **forbidden** from generating numerical ATS scores or percentage values.
- **Implementation**: Scores are generated deterministically in `atsScorer.ts` using mathematical weighted formulas. Gemini is provided the resulting scores strictly as input context to explain.

---

## Limitations & Risks

1. **OCR / Formatting Artifacts**: Heavily damaged PDF scans or non-standard multi-column layouts are pre-sanitized via `cleanResumeText` before model ingestion.
2. **API Rate Limits**: Handled via in-memory vector embedding caching (`embeddingCache`) to minimize redundant model calls for identical texts.

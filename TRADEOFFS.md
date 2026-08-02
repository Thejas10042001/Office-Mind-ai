# Architectural & Engineering Tradeoffs: Hybrid AI Resume Screening Engine

## Executive Overview
This document outlines the architectural decisions, trade-offs, performance considerations, and engineering rationales behind the **OfficeMind AI Hybrid ATS Screening Engine**.

---

## 1. Embeddings vs. Pure Keyword Matching

| Feature | Deterministic Keyword Matching | Vector Embeddings (`gemini-embedding-2-preview`) | Hybrid ATS Engine (Implemented) |
|---|---|---|---|
| **Semantic Understanding** | ❌ Fails on synonyms (e.g., "NodeJS" vs "Server-side JavaScript") | ✅ Captures semantic intent & context | ✅ Combines exact skill tags & vector semantic similarity |
| **Noise Resilience** | ❌ Vulnerable to keyword stuffing | ✅ Evaluates context & experience depth | ✅ Rejects stuffed keywords with low actual experience |
| **Speed / Latency** | ⚡ Extremely fast (<10ms) | ⏱️ ~120ms API latency | ⚡ ~150ms with vector embedding caching |
| **Deterministic Consistency** | ✅ 100% reproducible | ⚠️ Minor floating-point variances | ✅ Deterministic score baseline with 30% embedding weighting |

### Engineering Decision
We selected a **Hybrid ATS Architecture**:
- **70% Deterministic Score**: Explicit skill extraction, candidate experience years verification, education level ranking, and project portfolio alignment.
- **30% Semantic Cosine Similarity**: Generated via 768-dimensional dense vector embeddings (`gemini-embedding-2-preview`).

---

## 2. LLM Selection: Gemini 3.6 Flash vs. Prompt-Only Scoring

### Why Not LLM-Only Scoring?
- **Unreliable Variance**: Asking an LLM directly to "Give a score out of 100" results in temperature-based fluctuations (e.g., scoring the same candidate 82% on run 1 and 91% on run 2).
- **Hallucination Risk**: Pure LLMs may fabricate candidate experience years or missing skills.

### Our Solution (Explainable AI Engine)
1. **Mathematical Calculation**: The server calculates the exact skill ratio, experience match score, education score, and vector cosine similarity.
2. **LLM Explainer**: Gemini 3.6 Flash receives the pre-computed mathematical breakdown and generates structured qualitative summaries, recruiter risk factors, optimization recommendations, and candidate interview questions.

---

## 3. Latency, Cost & Performance Optimization

### In-Memory Vector Embedding Cache
- **Problem**: Generating embeddings on every candidate re-evaluation creates unnecessary API calls and latency.
- **Solution**: Implemented an in-memory string-hash cache (`embeddingCache`). Identical job descriptions or candidate resume sections return instantly from memory.

### Token Cost Mitigation
- Truncate input texts to 4,000 characters prior to vector embedding generation.
- Enforce strict JSON schemas (`responseMimeType: "application/json"`) to reduce output token bloat.

---

## 4. Security & Isolation Model

- **API Key Containment**: All calls to `@google/genai` (including embeddings, chat routing, and text-to-speech) reside exclusively inside `server.ts` and `/server/services/`.
- **Zero Client Exposure**: No API keys are bundled into frontend assets (`import.meta.env`).
- **Input Sanitization**: User prompt and resume texts are stripped of script tags and non-printable OCR artifacts before server processing.

---

## 5. Future Roadmap & Enterprise Scale

1. **Persistent Vector Store**: Migrate from in-memory embedding cache to PostgreSQL + `pgvector` or Firestore vector search.
2. **Batch Bulk Screening**: Asynchronous queuing for processing 1,000+ resumes simultaneously.
3. **Custom Weighting Configurations**: Allow enterprise recruiters to adjust weights (e.g., set Skills to 50% or Experience to 40%).

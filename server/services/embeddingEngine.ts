import { GoogleGenAI } from '@google/genai';

// In-Memory Cache for Embeddings
const embeddingCache = new Map<string, number[]>();

/**
 * Calculates Cosine Similarity between two numerical vectors of equal dimension.
 */
export function calculateCosineSimilarity(vecA: number[], vecB: number[]): number {
  if (!vecA || !vecB || vecA.length !== vecB.length || vecA.length === 0) {
    return 0;
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  if (normA === 0 || normB === 0) return 0;

  const similarity = dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  // Bound strictly between 0 and 1
  return Math.max(0, Math.min(1, similarity));
}

/**
 * Generates text embeddings using Google GenAI `gemini-embedding-2-preview` model with caching.
 */
export async function generateTextEmbedding(
  ai: GoogleGenAI,
  text: string
): Promise<number[]> {
  const trimmedText = text.trim().slice(0, 4000); // Truncate safely for embedding
  if (!trimmedText) return new Array(768).fill(0);

  if (embeddingCache.has(trimmedText)) {
    return embeddingCache.get(trimmedText)!;
  }

  try {
    const response = await ai.models.embedContent({
      model: 'gemini-embedding-2-preview',
      contents: trimmedText,
    });

    const res = response as any;
    const values = res.embedding?.values || res.embeddings?.[0]?.values;
    if (values && Array.isArray(values) && values.length > 0) {
      embeddingCache.set(trimmedText, values);
      return values;
    }
  } catch (error) {
    console.warn('Gemini embedding generation fallback:', error);
  }

  // Deterministic TF-IDF / Bag-of-Words fallback vector generator if embedding API fails or key missing
  const fallbackVector = generateBagOfWordsVector(trimmedText);
  embeddingCache.set(trimmedText, fallbackVector);
  return fallbackVector;
}

/**
 * Fallback feature vector generator based on token frequency hashing.
 */
function generateBagOfWordsVector(text: string, dimensions = 768): number[] {
  const vector = new Array(dimensions).fill(0);
  const words = text.toLowerCase().match(/\b[a-z0-9+#.-]{2,}\b/g) || [];

  for (const word of words) {
    let hash = 0;
    for (let i = 0; i < word.length; i++) {
      hash = (hash << 5) - hash + word.charCodeAt(i);
      hash |= 0;
    }
    const index = Math.abs(hash) % dimensions;
    vector[index] += 1;
  }

  // Normalize
  const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
  if (magnitude > 0) {
    return vector.map(v => v / magnitude);
  }
  return vector;
}

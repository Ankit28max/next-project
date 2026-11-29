import { z } from 'zod';
import { CATEGORY_RULES, classifyComplaintDeterministic } from './classification';
import { IAIProvider } from './types';
import { AIClassificationResult } from '@/types';

const geminiResponseSchema = z.object({
  predictedCategory: z.string().min(1),
  confidence: z.number().min(0).max(1),
  explanation: z.string().min(1),
  recommendedDepartmentCode: z.enum(['PWD', 'WATER', 'ELEC', 'HEALTH']),
  suggestedPriority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
});

/**
 * Deterministic Mock AI Provider
 * Provides immediate, zero-cost AI inference for demonstrations and testing.
 */
export class MockAIProvider implements IAIProvider {
  name = 'Mock AI Engine (Academic Deterministic)';
  version = 'v2.4-civic';

  async classify(title: string, description: string, _imageUrl?: string): Promise<AIClassificationResult> {
    return classifyComplaintDeterministic(title, description);
  }
}

/**
 * Live Google Gemini Provider
 * Activated when AI_PROVIDER="gemini" and GEMINI_API_KEY is configured in .env
 */
export class GeminiAIProvider implements IAIProvider {
  name = 'Google Gemini';
  version = 'gemini-1.5-flash';
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async classify(title: string, description: string, imageUrl?: string): Promise<AIClassificationResult> {
    if (!this.apiKey) {
      return new MockAIProvider().classify(title, description, imageUrl);
    }

    try {
      const prompt = `You are a civic grievance classifier. Analyze this complaint:
Title: ${title}
Description: ${description}
Return a strict JSON response with:
{
  "predictedCategory": "Roads & Potholes" | "Water Supply & Leakage" | "Sanitation & Garbage" | "Streetlights & Electricity" | "Drainage & Sewage" | "Public Property Damage" | "Other Civic Issues",
  "confidence": number between 0.7 and 0.99,
  "explanation": "brief reason for classification",
  "recommendedDepartmentCode": "PWD" | "WATER" | "ELEC" | "HEALTH",
  "suggestedPriority": "LOW" | "MEDIUM" | "HIGH" | "URGENT"
}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!res.ok) {
        throw new Error(`Gemini API returned status ${res.status}`);
      }

      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        const validated = geminiResponseSchema.safeParse(JSON.parse(text));
        if (validated.success) {
          const matchedRule = CATEGORY_RULES.find(
            (r) => r.categoryName.toLowerCase() === validated.data.predictedCategory.toLowerCase()
          );
          return {
            predictedCategory: validated.data.predictedCategory,
            predictedCategoryCode: matchedRule?.categoryCode || 'OTHER',
            confidence: Math.round(validated.data.confidence * 100) / 100,
            explanation: validated.data.explanation,
            recommendedDepartmentCode: validated.data.recommendedDepartmentCode,
            suggestedPriority: validated.data.suggestedPriority,
          };
        }
      }
    } catch (err) {
      console.warn('Gemini API call failed, using deterministic fallback:', err);
    }

    return new MockAIProvider().classify(title, description, imageUrl);
  }
}

export function getAIProvider(): IAIProvider {
  const providerType = process.env.AI_PROVIDER || 'mock';
  const geminiKey = process.env.GEMINI_API_KEY;

  if (providerType === 'gemini' && geminiKey) {
    return new GeminiAIProvider(geminiKey);
  }

  return new MockAIProvider();
}

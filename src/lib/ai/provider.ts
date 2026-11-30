import fs from 'fs/promises';
import path from 'path';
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
  imageMatchesComplaint: z.boolean().optional(),
  imageAssessment: z.string().optional(),
});

const SAFE_BLOB_URL_REGEX =
  /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/uploads\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;
const SAFE_LOCAL_UPLOAD_REGEX = /^\/uploads\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;

function inferMimeType(url: string, headerType?: string | null): string {
  if (headerType && /^image\/(jpeg|png|webp)$/i.test(headerType.split(';')[0].trim())) {
    return headerType.split(';')[0].trim().toLowerCase();
  }
  const lower = url.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

async function loadImageInlineData(
  imageUrl?: string
): Promise<{ mimeType: string; data: string } | null> {
  if (!imageUrl || imageUrl.includes('..')) return null;

  try {
    if (SAFE_BLOB_URL_REGEX.test(imageUrl)) {
      const res = await fetch(imageUrl, {
        cache: 'no-store',
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return null;
      const buffer = Buffer.from(await res.arrayBuffer());
      if (buffer.length === 0 || buffer.length > 8 * 1024 * 1024) return null;
      return {
        mimeType: inferMimeType(imageUrl, res.headers.get('content-type')),
        data: buffer.toString('base64'),
      };
    }

    if (SAFE_LOCAL_UPLOAD_REGEX.test(imageUrl)) {
      const fileName = path.basename(imageUrl);
      const uploadsRoot = path.resolve(process.cwd(), 'public', 'uploads');
      const resolvedPath = path.resolve(uploadsRoot, fileName);
      if (!resolvedPath.startsWith(uploadsRoot + path.sep)) return null;
      const buffer = await fs.readFile(resolvedPath);
      if (buffer.length === 0 || buffer.length > 8 * 1024 * 1024) return null;
      return {
        mimeType: inferMimeType(imageUrl),
        data: buffer.toString('base64'),
      };
    }
  } catch (err) {
    console.warn('Could not load image for Gemini vision analysis:', err);
  }

  return null;
}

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
 * Live Google Gemini Multimodal Provider (Text + Vision)
 * Activated when AI_PROVIDER="gemini" and GEMINI_API_KEY is configured in env.
 */
export class GeminiAIProvider implements IAIProvider {
  name = 'Google Gemini Vision';
  version: string;
  private apiKey: string;

  constructor(apiKey: string, model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite') {
    this.apiKey = apiKey.trim();
    this.version = model.trim();
  }

  async classify(title: string, description: string, imageUrl?: string): Promise<AIClassificationResult> {
    if (!this.apiKey) {
      return new MockAIProvider().classify(title, description, imageUrl);
    }

    try {
      const inlineImage = await loadImageInlineData(imageUrl);
      const hasImage = Boolean(inlineImage);

      const prompt = `You are a municipal civic grievance classifier and visual evidence verifier.
Analyze this citizen complaint${hasImage ? ' AND the attached photograph' : ''}:

Title: ${title}
Description: ${description}

${
  hasImage
    ? `Carefully inspect the attached image:
- Determine what the image actually depicts.
- Check whether the image genuinely shows a real-world civic/municipal infrastructure problem matching the complaint text.
- If the image is unrelated, random, a meme, selfie, blank/screenshot, indoor personal object, or contradicts the complaint text, set "imageMatchesComplaint" to false and lower "confidence" (e.g. 0.15 to 0.45).
- If the image genuinely supports the civic issue, set "imageMatchesComplaint" to true and set "confidence" appropriately (e.g. 0.78 to 0.98).`
    : 'No photo was attached. Classify based on the complaint text alone and omit or set imageMatchesComplaint to true.'
}

Return ONLY a strict JSON object with these exact keys:
{
  "predictedCategory": "Roads & Potholes" | "Water Supply & Leakage" | "Sanitation & Garbage" | "Streetlights & Electricity" | "Drainage & Sewage" | "Public Property Damage" | "Other Civic Issues",
  "confidence": number between 0.05 and 0.99,
  "explanation": "1-2 sentence explanation referencing the complaint details${hasImage ? ' and what is visible in the photo' : ''}",
  "recommendedDepartmentCode": "PWD" | "WATER" | "ELEC" | "HEALTH",
  "suggestedPriority": "LOW" | "MEDIUM" | "HIGH" | "URGENT",
  "imageMatchesComplaint": boolean,
  "imageAssessment": "short 1-sentence description of what the uploaded image actually shows (or 'No image attached')"
}`;

      const parts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > = [{ text: prompt }];

      if (inlineImage) {
        parts.push({ inlineData: inlineImage });
      }

      const modelsToTry = Array.from(
        new Set([this.version, 'gemini-3.5-flash-lite', 'gemini-3.8-flash'])
      );

      let lastError: Error | null = null;

      for (const modelName of modelsToTry) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const generationConfig: Record<string, unknown> = {
              responseMimeType: 'application/json',
              temperature: 0.2,
              maxOutputTokens: 1024,
            };
            if (modelName.includes('3.8')) {
              generationConfig.thinkingConfig = { thinkingLevel: 'LOW' };
            }

            const res = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'x-goog-api-key': this.apiKey,
                },
                body: JSON.stringify({
                  contents: [{ parts }],
                  generationConfig,
                }),
                signal: AbortSignal.timeout(20000),
              }
            );

            if (!res.ok) {
              const errBody = await res.text().catch(() => '');
              lastError = new Error(
                `Gemini API (${modelName}) returned status ${res.status}: ${errBody.slice(0, 300)}`
              );
              console.warn(lastError.message);
              // Retry once after short delay on transient 503/429, then move to fallback model
              if ((res.status === 503 || res.status === 429) && attempt === 0) {
                await new Promise((resolve) => setTimeout(resolve, 600));
                continue;
              }
              break;
            }

            const data = await res.json();
            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (rawText) {
              const cleaned = rawText
                .replace(/^```(?:json)?\s*/i, '')
                .replace(/\s*```$/, '')
                .trim();
              const validated = geminiResponseSchema.safeParse(JSON.parse(cleaned));
              if (validated.success) {
                this.version = modelName;
                const matchedRule = CATEGORY_RULES.find(
                  (r) =>
                    r.categoryName.toLowerCase() === validated.data.predictedCategory.toLowerCase()
                );
                return {
                  predictedCategory: matchedRule?.categoryName || validated.data.predictedCategory,
                  predictedCategoryCode: matchedRule?.categoryCode || 'OTHER',
                  confidence: Math.round(validated.data.confidence * 100) / 100,
                  explanation: validated.data.explanation,
                  recommendedDepartmentCode: validated.data.recommendedDepartmentCode,
                  suggestedPriority: validated.data.suggestedPriority,
                  imageVerified: hasImage,
                  imageMatchesComplaint: hasImage
                    ? (validated.data.imageMatchesComplaint ?? true)
                    : undefined,
                  imageAssessment: hasImage ? validated.data.imageAssessment : undefined,
                };
              }
            }
            break;
          } catch (attemptErr) {
            lastError = new Error(`Gemini API (${modelName}) failed: ${String(attemptErr)}`);
            console.warn(lastError.message);
            break;
          }
        }
      }

      if (lastError) {
        throw lastError;
      }
    } catch (err) {
      console.error('Gemini API call failed, using deterministic fallback:', err);
    }

    return new MockAIProvider().classify(title, description, imageUrl);
  }
}

export function getAIProvider(): IAIProvider {
  const providerType = (process.env.AI_PROVIDER || 'mock').trim().toLowerCase();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (providerType === 'gemini' && geminiKey) {
    return new GeminiAIProvider(geminiKey);
  }

  return new MockAIProvider();
}

import { AIClassificationResult } from '@/types';

export interface IAIProvider {
  name: string;
  version: string;
  classify(title: string, description: string, imageUrl?: string): Promise<AIClassificationResult>;
}

import { AIClassificationResult, Priority } from '@/types';

export interface CategoryKeywordRule {
  categoryCode: string;
  categoryName: string;
  departmentCode: string;
  keywords: Array<{ term: string; weight: number }>;
  suggestedPriority: Priority;
  baseConfidence: number;
}

export const CATEGORY_RULES: CategoryKeywordRule[] = [
  {
    categoryCode: 'ROADS',
    categoryName: 'Roads & Potholes',
    departmentCode: 'PWD',
    keywords: [
      { term: 'pothole', weight: 3 },
      { term: 'asphalt', weight: 3 },
      { term: 'crater', weight: 3 },
      { term: 'pavement', weight: 2 },
      { term: 'street damage', weight: 3 },
      { term: 'crack in road', weight: 3 },
      { term: 'traffic barrier', weight: 2 },
      { term: 'cave-in', weight: 3 },
      { term: 'tar', weight: 2 },
      { term: 'highway', weight: 1 },
      { term: 'road', weight: 1 },
    ],
    suggestedPriority: 'HIGH',
    baseConfidence: 0.92,
  },
  {
    categoryCode: 'WATER_SUPPLY',
    categoryName: 'Water Supply & Leakage',
    departmentCode: 'WATER',
    keywords: [
      { term: 'water leak', weight: 3 },
      { term: 'pipe burst', weight: 3 },
      { term: 'pipeline', weight: 3 },
      { term: 'no water', weight: 3 },
      { term: 'contaminated water', weight: 3 },
      { term: 'water pressure', weight: 3 },
      { term: 'supply disruption', weight: 2 },
      { term: 'meter leak', weight: 3 },
      { term: 'water supply', weight: 3 },
      { term: 'water', weight: 1 },
      { term: 'pipe', weight: 2 },
      { term: 'tap', weight: 2 },
    ],
    suggestedPriority: 'HIGH',
    baseConfidence: 0.94,
  },
  {
    categoryCode: 'SANITATION',
    categoryName: 'Sanitation & Garbage',
    departmentCode: 'HEALTH',
    keywords: [
      { term: 'garbage', weight: 3 },
      { term: 'trash', weight: 3 },
      { term: 'waste', weight: 2 },
      { term: 'dump', weight: 2 },
      { term: 'dustbin', weight: 3 },
      { term: 'litter', weight: 2 },
      { term: 'filth', weight: 2 },
      { term: 'stagnant smell', weight: 2 },
      { term: 'cleanliness', weight: 2 },
      { term: 'debris', weight: 2 },
      { term: 'dead animal', weight: 3 },
      { term: 'sanitation', weight: 3 },
    ],
    suggestedPriority: 'MEDIUM',
    baseConfidence: 0.89,
  },
  {
    categoryCode: 'LIGHTING',
    categoryName: 'Streetlights & Electricity',
    departmentCode: 'ELEC',
    keywords: [
      { term: 'streetlight', weight: 3 },
      { term: 'street light', weight: 3 },
      { term: 'electric pole', weight: 3 },
      { term: 'sparking wire', weight: 3 },
      { term: 'power cut', weight: 3 },
      { term: 'dark street', weight: 3 },
      { term: 'transformer', weight: 3 },
      { term: 'hanging cable', weight: 3 },
      { term: 'light bulb', weight: 2 },
      { term: 'blackout', weight: 3 },
      { term: 'electricity', weight: 2 },
      { term: 'dark', weight: 1 },
    ],
    suggestedPriority: 'MEDIUM',
    baseConfidence: 0.91,
  },
  {
    categoryCode: 'DRAINAGE',
    categoryName: 'Drainage & Sewage',
    departmentCode: 'WATER',
    keywords: [
      { term: 'overflowing drain', weight: 3 },
      { term: 'clogged drain', weight: 3 },
      { term: 'manhole', weight: 3 },
      { term: 'sewage', weight: 3 },
      { term: 'sewer', weight: 3 },
      { term: 'waterlogging', weight: 3 },
      { term: 'drainage', weight: 3 },
      { term: 'drain', weight: 2 },
      { term: 'gutter', weight: 2 },
      { term: 'flooding', weight: 2 },
    ],
    suggestedPriority: 'HIGH',
    baseConfidence: 0.93,
  },
  {
    categoryCode: 'PUBLIC_DAMAGE',
    categoryName: 'Public Property Damage',
    departmentCode: 'PWD',
    keywords: [
      { term: 'broken bench', weight: 3 },
      { term: 'vandalism', weight: 3 },
      { term: 'damaged park', weight: 3 },
      { term: 'fence broken', weight: 3 },
      { term: 'footpath damaged', weight: 3 },
      { term: 'public toilet damage', weight: 3 },
      { term: 'signboard down', weight: 3 },
      { term: 'bus stop', weight: 2 },
    ],
    suggestedPriority: 'MEDIUM',
    baseConfidence: 0.86,
  },
];

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function matchesWholeTerm(content: string, term: string): boolean {
  const escaped = escapeRegex(term);
  // Allow simple plural 's' at the end of single words (e.g. pothole/potholes, streetlight/streetlights)
  const suffix = term.includes(' ') ? '' : 's?';
  const regex = new RegExp(`\\b${escaped}${suffix}\\b`, 'i');
  return regex.test(content);
}

export function classifyComplaintDeterministic(
  title: string,
  description: string
): AIClassificationResult {
  const content = `${title} ${description}`.toLowerCase();

  let bestMatch: CategoryKeywordRule | null = null;
  let maxWeightedScore = 0;
  let bestHitCount = 0;

  for (const rule of CATEGORY_RULES) {
    let weightedScore = 0;
    let hits = 0;
    for (const kw of rule.keywords) {
      if (matchesWholeTerm(content, kw.term)) {
        weightedScore += kw.weight;
        hits += 1;
      }
    }
    if (weightedScore > maxWeightedScore) {
      maxWeightedScore = weightedScore;
      bestHitCount = hits;
      bestMatch = rule;
    }
  }

  const urgencyKeywords = [
    'urgent',
    'emergency',
    'danger',
    'hazard',
    'sparking',
    'burst',
    'accident',
    'overflowing',
    'critical',
  ];
  const hasUrgency = urgencyKeywords.some((w) => matchesWholeTerm(content, w));

  if (bestMatch && bestHitCount > 0) {
    const confidence = Math.min(0.98, bestMatch.baseConfidence + bestHitCount * 0.02);
    const priority: Priority = hasUrgency ? 'URGENT' : bestMatch.suggestedPriority;

    return {
      predictedCategory: bestMatch.categoryName,
      predictedCategoryCode: bestMatch.categoryCode,
      confidence: Math.round(confidence * 100) / 100,
      recommendedDepartmentCode: bestMatch.departmentCode,
      suggestedPriority: priority,
      explanation: `Identified civic context matching "${bestMatch.categoryName}" based on linguistic markers (${bestHitCount} direct indicators found). Recommended routing to ${bestMatch.departmentCode}.`,
    };
  }

  return {
    predictedCategory: 'Other Civic Issues',
    predictedCategoryCode: 'OTHER',
    confidence: 0.72,
    recommendedDepartmentCode: 'PWD',
    suggestedPriority: hasUrgency ? 'HIGH' : 'MEDIUM',
    explanation:
      'General civic complaint with broad phrasing. Routed to general Public Works for initial assessment.',
  };
}

import { prisma } from '@/lib/db/prisma';
import { calculateHaversineDistance, calculateTextSimilarity } from '@/lib/utils';
import { DuplicateDetectionMatch } from '@/types';

export interface DuplicateDetectionParams {
  complaintId?: string;
  title: string;
  description: string;
  categoryId?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  imageHash?: string | null;
  imageHashes?: string[];
  maxRadiusKm?: number;
  threshold?: number;
}

export async function detectDuplicateComplaints({
  complaintId,
  title,
  description,
  categoryId,
  latitude,
  longitude,
  imageHash,
  imageHashes = [],
  maxRadiusKm = Number(process.env.DUPLICATE_RADIUS_KM) || 2.0,
  threshold = Number(process.env.DUPLICATE_THRESHOLD) || 0.6,
}: DuplicateDetectionParams): Promise<{
  highestDuplicateScore: number;
  matches: DuplicateDetectionMatch[];
}> {
  const allHashes = Array.from(
    new Set([...imageHashes, ...(imageHash ? [imageHash] : [])].filter(Boolean))
  );

  // Restrict to active complaints from the last 60 days; add a generous lat/lng bounding box when coordinates exist
  const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);
  const where: any = {
    id: complaintId ? { not: complaintId } : undefined,
    status: { notIn: ['REJECTED'] },
    createdAt: { gte: sixtyDaysAgo },
  };

  if (latitude != null && longitude != null) {
    const latDelta = (maxRadiusKm * 1.5) / 111.0;
    const lngDelta = (maxRadiusKm * 1.5) / (111.0 * Math.max(0.2, Math.cos((latitude * Math.PI) / 180)));
    where.OR = [
      {
        latitude: { gte: latitude - latDelta, lte: latitude + latDelta },
        longitude: { gte: longitude - lngDelta, lte: longitude + lngDelta },
      },
      ...(allHashes.length > 0 ? [{ images: { some: { imageHash: { in: allHashes } } } }] : []),
      ...(categoryId ? [{ categoryId }] : []),
    ];
  }

  const existingComplaints = await prisma.complaint.findMany({
    where,
    include: {
      images: { select: { imageHash: true } },
    },
    take: 150,
    orderBy: { createdAt: 'desc' },
  });

  const fullNewText = `${title} ${description}`;
  const scoredMatches: DuplicateDetectionMatch[] = [];
  let maxObservedScore = 0.0;

  for (const existing of existingComplaints) {
    const existingFullText = `${existing.title} ${existing.description}`;

    // 1. Text Similarity Score (0.0 to 1.0)
    const textSim = calculateTextSimilarity(fullNewText, existingFullText);

    // 2. Geographic Distance & Score
    const distanceKm = calculateHaversineDistance(
      latitude,
      longitude,
      existing.latitude,
      existing.longitude
    );

    let geoSim = 0.0;
    if (distanceKm <= maxRadiusKm) {
      geoSim = Math.max(0, 1 - distanceKm / maxRadiusKm);
    }

    // 3. Category Match Bonus
    const categoryMatches = Boolean(categoryId && existing.categoryId && categoryId === existing.categoryId);
    const categoryScore = categoryMatches ? 1.0 : 0.0;

    // 4. Image Hash Similarity across all uploaded images
    let imgSim = 0.0;
    if (allHashes.length > 0 && existing.images.length > 0) {
      const matchFound = existing.images.some(
        (img) => img.imageHash && allHashes.includes(img.imageHash)
      );
      if (matchFound) {
        imgSim = 0.95;
      }
    }

    // 5. Temporal Proximity (decay over 60 days)
    const ageInDays = Math.max(
      0,
      (Date.now() - new Date(existing.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    );
    const temporalFactor = Math.max(0.5, 1 - ageInDays / 60);

    // Weighted Combined Score: Text 35%, Geo 35%, Category 15%, Image 15%
    let combined =
      (textSim * 0.35 + geoSim * 0.35 + categoryScore * 0.15 + imgSim * 0.15) * temporalFactor;

    if (textSim > 0.65 && distanceKm < 0.3) {
      combined = Math.min(0.99, combined + 0.2);
    }

    combined = Math.round(combined * 100) / 100;
    if (combined > maxObservedScore) {
      maxObservedScore = combined;
    }

    if (combined >= threshold) {
      const reasons: string[] = [];
      if (distanceKm < 0.5) reasons.push(`Close proximity (${distanceKm.toFixed(2)} km away)`);
      if (textSim > 0.5) reasons.push(`High text similarity (${Math.round(textSim * 100)}%)`);
      if (categoryMatches) reasons.push('Identical civic category');
      if (imgSim > 0.8) reasons.push('Matching photo evidence signature');

      scoredMatches.push({
        matchedComplaintId: existing.id,
        referenceNumber: existing.referenceNumber,
        title: existing.title,
        textSimilarity: Math.round(textSim * 100) / 100,
        imageSimilarity: Math.round(imgSim * 100) / 100,
        geographicDistanceKm: distanceKm,
        combinedScore: combined,
        matchReason: reasons.join('; ') || 'Moderate multi-signal correlation',
        createdAt: existing.createdAt.toISOString(),
      });
    }
  }

  scoredMatches.sort((a, b) => b.combinedScore - a.combinedScore);

  return {
    highestDuplicateScore: scoredMatches.length > 0 ? scoredMatches[0].combinedScore : maxObservedScore,
    matches: scoredMatches.slice(0, 5),
  };
}

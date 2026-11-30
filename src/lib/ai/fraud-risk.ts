import { prisma } from '@/lib/db/prisma';
import { CATEGORY_RULES, matchesWholeTerm } from './classification';
import { DuplicateDetectionMatch, FraudRiskAssessment, FraudRiskLevel } from '@/types';

export interface FraudAssessmentParams {
  complaintId?: string;
  citizenId: string;
  title: string;
  description: string;
  categoryName?: string;
  selectedCategoryName?: string | null;
  imageHash?: string | null;
  imageHashes?: string[];
  imageMatchesComplaint?: boolean;
  imageAssessment?: string;
  latitude?: number | null;
  longitude?: number | null;
  duplicateMatches?: DuplicateDetectionMatch[];
}

export async function assessFraudRisk({
  complaintId,
  citizenId,
  title,
  description,
  categoryName = 'General',
  selectedCategoryName = null,
  imageHash,
  imageHashes = [],
  imageMatchesComplaint,
  imageAssessment,
}: FraudAssessmentParams): Promise<FraudRiskAssessment> {
  let riskScore = 10; // Baseline low risk score
  const flagReasons: string[] = [];

  const indicators = {
    reusedImageAcrossComplaints: false,
    descriptionSpamPattern: false,
    categoryImageMismatch: false,
    velocityAlert: false,
    suspiciousMetadata: false,
  };

  const trimmedDescription = description.trim();
  const combinedText = `${title} ${description}`.trim();

  // 1. Description Quality & Spam Pattern Check
  if (trimmedDescription.length < 25) {
    riskScore += 25;
    indicators.descriptionSpamPattern = true;
    flagReasons.push('Description is unusually brief (< 25 characters) and lacks situational details');
  }

  const gibberishRegex = /(.)\1{4,}|asdf|qwerty|zxcv|12345/i;
  if (gibberishRegex.test(combinedText)) {
    riskScore += 30;
    indicators.descriptionSpamPattern = true;
    flagReasons.push('Repetitive character or keyboard-smash patterns detected in grievance text');
  }

  // 2. Velocity Check (4th+ submission within 10 minutes, excluding current complaint)
  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
  const recentSubmissionsCount = await prisma.complaint.count({
    where: {
      citizenId,
      createdAt: { gte: tenMinutesAgo },
      id: complaintId ? { not: complaintId } : undefined,
    },
  });

  if (recentSubmissionsCount >= 3) {
    riskScore += 35;
    indicators.velocityAlert = true;
    flagReasons.push(
      `Velocity anomaly: Citizen submitted ${recentSubmissionsCount + 1} grievances within 10 minutes`
    );
  }

  // 3. Reused Evidence Images Across Disparate Complaints (checks ALL uploaded image hashes)
  const allHashes = Array.from(
    new Set([...imageHashes, ...(imageHash ? [imageHash] : [])].filter(Boolean))
  );

  if (allHashes.length > 0) {
    const reusedImageComplaints = await prisma.complaintImage.findMany({
      where: {
        imageHash: { in: allHashes },
        complaintId: complaintId ? { not: complaintId } : undefined,
      },
      include: {
        complaint: {
          select: {
            id: true,
            referenceNumber: true,
            citizenId: true,
            title: true,
          },
        },
      },
      take: 10,
    });

    if (reusedImageComplaints.length > 0) {
      const differentUserReuse = reusedImageComplaints.some(
        (img) => img.complaint.citizenId !== citizenId
      );

      if (differentUserReuse) {
        riskScore += 45;
        indicators.reusedImageAcrossComplaints = true;
        const refNumbers = Array.from(
          new Set(reusedImageComplaints.map((c) => c.complaint.referenceNumber))
        ).join(', ');
        flagReasons.push(
          `Image evidence hash matches existing submissions from different citizen accounts (${refNumbers})`
        );
      } else if (reusedImageComplaints.length >= 2) {
        riskScore += 20;
        indicators.reusedImageAcrossComplaints = true;
        flagReasons.push('Image evidence previously submitted multiple times by this citizen');
      }
    }
  }

  // 4. Visual Evidence Verification (from Multimodal AI Vision when enabled)
  if (imageMatchesComplaint === false) {
    riskScore += 55;
    indicators.categoryImageMismatch = true;
    flagReasons.push(
      imageAssessment
        ? `Visual evidence mismatch: ${imageAssessment}`
        : 'Visual evidence mismatch: Uploaded photo does not appear to depict the reported civic issue.'
    );
  }

  // 5. Category & Description Semantic Consistency (uses unified CATEGORY_RULES)
  const targetCategoryName = selectedCategoryName || categoryName;
  const matchedRule = CATEGORY_RULES.find(
    (rule) => rule.categoryName.toLowerCase() === targetCategoryName.toLowerCase()
  );

  if (matchedRule && combinedText.length > 30) {
    const hasCategoryWords = matchedRule.keywords.some((kw) =>
      matchesWholeTerm(combinedText, kw.term)
    );
    if (!hasCategoryWords) {
      riskScore += 15;
      indicators.categoryImageMismatch = true;
      flagReasons.push(
        `Grievance text does not contain typical terminology for category "${targetCategoryName}"`
      );
    }
  }

  // Clamp score between 5 and 98
  riskScore = Math.min(98, Math.max(5, riskScore));

  const highThreshold = Number(process.env.FRAUD_ALERT_THRESHOLD) || 65;
  let riskLevel: FraudRiskLevel = 'LOW';
  let recommendedAction = 'Routine department processing. Evidence appears standard.';

  if (riskScore >= highThreshold) {
    riskLevel = 'HIGH';
    recommendedAction =
      'Hold for manual department officer verification. Request high-resolution geo-tagged photo or on-site field inspection.';
  } else if (riskScore >= 35) {
    riskLevel = 'MEDIUM';
    recommendedAction =
      'Proceed with standard review, but verify image uniqueness and citizen contact details before dispatching field staff.';
  }

  return {
    riskScore,
    riskLevel,
    flagReasons:
      flagReasons.length > 0
        ? flagReasons
        : ['No suspicious patterns detected. Standard grievance submission.'],
    recommendedAction,
    indicators,
  };
}

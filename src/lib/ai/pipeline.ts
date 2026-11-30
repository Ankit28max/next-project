import { Prisma } from '@prisma/client';
import { detectDuplicateComplaints } from './duplicate-detection';
import { assessFraudRisk } from './fraud-risk';
import { getAIProvider } from './provider';
import { routeGrievance } from './routing';
import { prisma } from '@/lib/db/prisma';
import { createNotification } from '@/lib/notifications';
import { ComplaintStatus, FullAIAnalysisReport, Priority } from '@/types';

export interface ProcessComplaintParams {
  complaintId: string;
  referenceNumber?: string;
  citizenId: string;
  title: string;
  description: string;
  categoryId?: string | null;
  preferredDepartmentId?: string | null;
  urgencyDeclared?: boolean;
  latitude?: number | null;
  longitude?: number | null;
  imageHash?: string | null;
  imageHashes?: string[];
  imageUrls?: string[];
}

export interface PipelineExecutionResult extends FullAIAnalysisReport {
  resolvedStatus: ComplaintStatus;
  resolvedDepartmentName?: string | null;
  resolvedPriority: Priority;
}

const PRIORITY_RANK: Record<Priority, number> = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
  URGENT: 4,
};

function maxPriority(a: Priority, b?: Priority): Priority {
  if (!b) return a;
  return PRIORITY_RANK[b] > PRIORITY_RANK[a] ? b : a;
}

export async function runFullAIProcessingPipeline({
  complaintId,
  referenceNumber,
  citizenId,
  title,
  description,
  categoryId,
  preferredDepartmentId,
  urgencyDeclared = false,
  latitude,
  longitude,
  imageHash,
  imageHashes = [],
  imageUrls = [],
}: ProcessComplaintParams): Promise<PipelineExecutionResult> {
  const provider = getAIProvider();

  try {
    // 1. Classification
    const classification = await provider.classify(title, description, imageUrls[0]);

    // Resolve categoryId if citizen left it for auto-detection, and load citizen-selected name if present
    let effectiveCategoryId = categoryId || null;
    let selectedCategoryName: string | null = null;

    if (effectiveCategoryId) {
      const existingCat = await prisma.complaintCategory.findUnique({
        where: { id: effectiveCategoryId },
        select: { id: true, name: true },
      });
      if (existingCat) {
        selectedCategoryName = existingCat.name;
      } else {
        effectiveCategoryId = null;
      }
    }

    if (!effectiveCategoryId && classification.predictedCategoryCode) {
      const predictedCat = await prisma.complaintCategory.findUnique({
        where: { code: classification.predictedCategoryCode },
        select: { id: true },
      });
      if (predictedCat) {
        effectiveCategoryId = predictedCat.id;
      }
    }

    const allHashes = Array.from(
      new Set([...imageHashes, ...(imageHash ? [imageHash] : [])].filter(Boolean))
    );

    // 2. Duplicate Detection (uses resolved effectiveCategoryId & all uploaded image hashes)
    const duplicateResult = await detectDuplicateComplaints({
      complaintId,
      title,
      description,
      categoryId: effectiveCategoryId,
      latitude,
      longitude,
      imageHashes: allHashes,
    });

    // 3. Fraud Risk Assessment
    const fraudAssessment = await assessFraudRisk({
      complaintId,
      citizenId,
      title,
      description,
      categoryName: classification.predictedCategory,
      selectedCategoryName,
      imageHashes: allHashes,
      imageMatchesComplaint: classification.imageMatchesComplaint,
      imageAssessment: classification.imageAssessment,
      latitude,
      longitude,
      duplicateMatches: duplicateResult.matches,
    });

    // 4. Routing & Officer Assignment
    const routing = await routeGrievance(
      effectiveCategoryId,
      classification.recommendedDepartmentCode,
      `${title} ${description}`,
      preferredDepartmentId
    );

    // 5. Final Priority (respects urgencyDeclared & routing rule priority)
    let resolvedPriority = maxPriority(classification.suggestedPriority, routing.matchedRulePriority);
    if (urgencyDeclared && PRIORITY_RANK[resolvedPriority] < PRIORITY_RANK.HIGH) {
      resolvedPriority = 'HIGH';
    }

    const resolvedStatus: ComplaintStatus = routing.assignedOfficerId ? 'ASSIGNED' : 'UNDER_REVIEW';

    // 6. Persist Duplicate Matches to Database
    if (duplicateResult.matches.length > 0) {
      await prisma.complaintMatch.deleteMany({
        where: { complaintId },
      });

      for (const match of duplicateResult.matches) {
        await prisma.complaintMatch.create({
          data: {
            complaintId,
            matchedComplaintId: match.matchedComplaintId,
            textSimilarity: match.textSimilarity,
            imageSimilarity: match.imageSimilarity,
            geographicDistance: match.geographicDistanceKm,
            combinedScore: match.combinedScore,
            matchReason: match.matchReason,
          },
        });
      }
    }

    // 7. Persist ComplaintAnalysis Record (JSON-safe InputJsonValue cast for strict TS)
    const rawResultJson = JSON.parse(
      JSON.stringify({
        classification,
        fraudAssessment,
        routing,
        duplicateMatchesCount: duplicateResult.matches.length,
      })
    ) as Prisma.InputJsonValue;

    await prisma.complaintAnalysis.create({
      data: {
        complaintId,
        modelProvider: provider.name,
        modelVersion: provider.version,
        predictedCategory: classification.predictedCategory,
        confidence: classification.confidence,
        duplicateScore: duplicateResult.highestDuplicateScore,
        fraudRiskScore: fraudAssessment.riskScore,
        fraudRiskLevel: fraudAssessment.riskLevel,
        explanation: `${classification.explanation} | Routing: ${routing.routingRationale}`,
        rawResult: rawResultJson,
      },
    });

    // 8. Update Complaint with resolved categoryId, AI Outputs, Department & Officer
    await prisma.complaint.update({
      where: { id: complaintId },
      data: {
        categoryId: effectiveCategoryId || undefined,
        aiCategory: classification.predictedCategory,
        aiConfidence: classification.confidence,
        aiExplanation: classification.explanation,
        duplicateScore: duplicateResult.highestDuplicateScore,
        fraudRiskScore: fraudAssessment.riskScore,
        fraudRiskLevel: fraudAssessment.riskLevel,
        priority: resolvedPriority,
        departmentId: routing.departmentId || undefined,
        assignedOfficerId: routing.assignedOfficerId || undefined,
        status: resolvedStatus,
      },
    });

    // 9. Create Status History record
    await prisma.complaintStatusHistory.create({
      data: {
        complaintId,
        actorId: null,
        previousStatus: 'SUBMITTED',
        newStatus: resolvedStatus,
        remarks: `Automated triage complete (${provider.name}). ${routing.routingRationale}`,
        isInternal: false,
      },
    });

    // 10. Notify assigned officer of new case (and flag alerts if applicable)
    if (routing.assignedOfficerUserId) {
      const refLabel = referenceNumber || complaintId;
      const alertSuffix =
        fraudAssessment.riskLevel === 'HIGH'
          ? ' Advisory high-risk flag requires manual verification.'
          : duplicateResult.matches.length > 0
          ? ` ${duplicateResult.matches.length} potential duplicate(s) linked.`
          : '';
      await createNotification({
        userId: routing.assignedOfficerUserId,
        complaintId,
        title: `New docket assigned: ${refLabel}`,
        message: `"${title}" has been assigned to you (${resolvedPriority} priority).${alertSuffix}`,
        type: fraudAssessment.riskLevel === 'HIGH' ? 'FRAUD_ALERT' : 'ASSIGNMENT',
      });
    }

    return {
      classification: {
        ...classification,
        suggestedPriority: resolvedPriority,
      },
      duplicateScore: duplicateResult.highestDuplicateScore,
      topDuplicates: duplicateResult.matches,
      fraudAssessment,
      provider: provider.name,
      modelVersion: provider.version,
      resolvedStatus,
      resolvedDepartmentName: routing.departmentName,
      resolvedPriority,
    };
  } catch (error) {
    console.error('Error during AI grievance processing pipeline:', error);

    return {
      classification: {
        predictedCategory: 'General Review',
        confidence: 0.5,
        explanation: 'AI Pipeline deferred. Complaint placed in manual triage queue.',
        suggestedPriority: urgencyDeclared ? 'HIGH' : 'MEDIUM',
      },
      duplicateScore: 0,
      topDuplicates: [],
      fraudAssessment: {
        riskScore: 20,
        riskLevel: 'LOW',
        flagReasons: ['Automated pipeline deferred. Pending officer review.'],
        recommendedAction: 'Manual verification recommended.',
        indicators: {
          reusedImageAcrossComplaints: false,
          descriptionSpamPattern: false,
          categoryImageMismatch: false,
          velocityAlert: false,
          suspiciousMetadata: false,
        },
      },
      provider: 'System Fallback',
      modelVersion: '1.0',
      resolvedStatus: 'SUBMITTED',
      resolvedDepartmentName: null,
      resolvedPriority: urgencyDeclared ? 'HIGH' : 'MEDIUM',
    };
  }
}

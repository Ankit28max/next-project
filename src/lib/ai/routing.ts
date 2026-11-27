import { prisma } from '@/lib/db/prisma';
import { matchesWholeTerm } from './classification';
import { Priority } from '@/types';

export interface RoutingResult {
  departmentId: string | null;
  departmentCode: string | null;
  departmentName: string | null;
  assignedOfficerId: string | null;
  assignedOfficerUserId: string | null;
  assignedOfficerName: string | null;
  matchedRulePriority?: Priority;
  routingRationale: string;
}

export async function routeGrievance(
  categoryId?: string | null,
  recommendedDepartmentCode?: string | null,
  textDescription?: string,
  preferredDepartmentId?: string | null
): Promise<RoutingResult> {
  let targetDepartment: { id: string; code: string; name: string } | null = null;
  let matchedRulePriority: Priority | undefined;
  let ruleRationale = 'Routed using default civic category mapping';

  // 1. Honor explicit preferredDepartmentId if valid
  if (preferredDepartmentId) {
    const preferred = await prisma.department.findUnique({
      where: { id: preferredDepartmentId },
    });
    if (preferred) {
      targetDepartment = preferred;
      ruleRationale = `Routed to preferred department ${preferred.name}`;
    }
  }

  // 2. Match by category's default department
  if (!targetDepartment && categoryId) {
    const category = await prisma.complaintCategory.findUnique({
      where: { id: categoryId },
      include: { defaultDepartment: true },
    });

    if (category?.defaultDepartment) {
      targetDepartment = category.defaultDepartment;
      ruleRationale = `Routed via category "${category.name}" to ${category.defaultDepartment.name}`;
    }
  }

  // 3. Check active custom routing rules using whole-word best-match scoring
  if (!targetDepartment && textDescription) {
    const activeRules = await prisma.routingRule.findMany({
      where: { active: true },
      include: { department: true },
      orderBy: { createdAt: 'asc' },
    });

    let bestRule: (typeof activeRules)[number] | null = null;
    let bestHits = 0;

    for (const rule of activeRules) {
      const keywords = rule.keywords
        .split(',')
        .map((k) => k.trim().toLowerCase())
        .filter((k) => k.length > 2);

      let hits = 0;
      for (const kw of keywords) {
        if (matchesWholeTerm(textDescription, kw)) {
          hits += 1;
        }
      }
      if (hits > bestHits) {
        bestHits = hits;
        bestRule = rule;
      }
    }

    if (bestRule && bestHits > 0) {
      targetDepartment = bestRule.department;
      matchedRulePriority = bestRule.priority as Priority;
      ruleRationale = `Matched routing rule "${bestRule.keywords}" -> ${bestRule.department.name}`;
    }
  }

  // 4. Fallback to AI-recommended department code (e.g. "PWD", "WATER", "ELEC", "HEALTH")
  if (!targetDepartment && recommendedDepartmentCode) {
    const dept = await prisma.department.findUnique({
      where: { code: recommendedDepartmentCode },
    });
    if (dept) {
      targetDepartment = dept;
      ruleRationale = `Routed via classifier department code "${recommendedDepartmentCode}" to ${dept.name}`;
    }
  }

  // 5. Default fallback to first active department
  if (!targetDepartment) {
    const firstDept = await prisma.department.findFirst({
      orderBy: { code: 'asc' },
    });
    if (firstDept) {
      targetDepartment = firstDept;
      ruleRationale = 'Default civic triage assigned to general administration queue';
    }
  }

  if (!targetDepartment) {
    return {
      departmentId: null,
      departmentCode: null,
      departmentName: null,
      assignedOfficerId: null,
      assignedOfficerUserId: null,
      assignedOfficerName: null,
      routingRationale: 'No department available in system',
    };
  }

  // 6. Workload balancing: Find active officers in this department and pick lowest open count
  const officers = await prisma.officerProfile.findMany({
    where: {
      departmentId: targetDepartment.id,
      active: true,
    },
    include: {
      user: { select: { id: true, name: true } },
      complaintsAssigned: {
        where: {
          status: {
            in: [
              'SUBMITTED',
              'UNDER_REVIEW',
              'ASSIGNED',
              'IN_PROGRESS',
              'AWAITING_CITIZEN_RESPONSE',
              'REOPENED',
            ],
          },
        },
        select: { id: true },
      },
    },
  });

  let assignedOfficerId: string | null = null;
  let assignedOfficerUserId: string | null = null;
  let assignedOfficerName: string | null = null;

  if (officers.length > 0) {
    officers.sort((a, b) => a.complaintsAssigned.length - b.complaintsAssigned.length);
    const chosen = officers[0];
    assignedOfficerId = chosen.id;
    assignedOfficerUserId = chosen.user.id;
    assignedOfficerName = chosen.user.name;
    ruleRationale += ` | Assigned to Officer ${chosen.user.name} (Workload: ${chosen.complaintsAssigned.length} active cases)`;
  } else {
    ruleRationale += ' | No individual officer assigned; queued for department review';
  }

  return {
    departmentId: targetDepartment.id,
    departmentCode: targetDepartment.code,
    departmentName: targetDepartment.name,
    assignedOfficerId,
    assignedOfficerUserId,
    assignedOfficerName,
    matchedRulePriority,
    routingRationale: ruleRationale,
  };
}

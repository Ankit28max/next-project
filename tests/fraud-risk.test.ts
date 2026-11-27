import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockCount = vi.fn();
const mockFindMany = vi.fn();

vi.mock('@/lib/db/prisma', () => ({
  prisma: {
    complaint: {
      count: (...args: unknown[]) => mockCount(...args),
    },
    complaintImage: {
      findMany: (...args: unknown[]) => mockFindMany(...args),
    },
  },
}));

import { assessFraudRisk } from '@/lib/ai/fraud-risk';

describe('Suspicious Complaint & Fraud Risk Assessment Engine', () => {
  beforeEach(() => {
    mockCount.mockReset().mockResolvedValue(0);
    mockFindMany.mockReset().mockResolvedValue([]);
  });

  it('rates detailed genuine complaints as LOW risk', async () => {
    const result = await assessFraudRisk({
      citizenId: 'citizen-1',
      title: 'Deep pothole near Sector 14 Metro Station',
      description: 'Large crater on the main road asphalt causing vehicles to swerve dangerously near the junction.',
      categoryName: 'Roads & Potholes',
    });

    expect(result.riskScore).toBe(10);
    expect(result.riskLevel).toBe('LOW');
    expect(result.indicators.descriptionSpamPattern).toBe(false);
  });

  it('flags brief keyboard-smash spam submissions as HIGH risk', async () => {
    const result = await assessFraudRisk({
      citizenId: 'citizen-1',
      title: 'asdfghjk test',
      description: 'qwerty 12345 test',
      categoryName: 'Roads & Potholes',
    });

    expect(result.riskScore).toBeGreaterThanOrEqual(65);
    expect(result.riskLevel).toBe('HIGH');
    expect(result.indicators.descriptionSpamPattern).toBe(true);
  });

  it('flags velocity bursts on the 4th submission within 10 minutes', async () => {
    mockCount.mockResolvedValue(3);

    const result = await assessFraudRisk({
      citizenId: 'citizen-1',
      title: 'Broken streetlight near main park gate',
      description: 'Streetlight pole outside the park entrance has been dark for three consecutive evenings.',
      categoryName: 'Streetlights & Electricity',
    });

    expect(result.indicators.velocityAlert).toBe(true);
    expect(result.riskScore).toBeGreaterThanOrEqual(45);
    expect(result.riskLevel).toBe('MEDIUM');
  });

  it('flags reused photo evidence across different citizen accounts', async () => {
    mockFindMany.mockResolvedValue([
      {
        complaint: {
          id: 'c-other',
          referenceNumber: 'GRV-2026-10045',
          citizenId: 'citizen-other',
          title: 'Water leak',
        },
      },
    ]);

    const result = await assessFraudRisk({
      citizenId: 'citizen-1',
      title: 'Garbage dump behind community market',
      description: 'Overflowing garbage bins and waste pileup blocking the residential alley for four days.',
      categoryName: 'Sanitation & Garbage',
      imageHashes: ['sha256-reusedhash123'],
    });

    expect(result.indicators.reusedImageAcrossComplaints).toBe(true);
    expect(result.riskScore).toBeGreaterThanOrEqual(55);
  });
});

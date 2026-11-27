import { describe, it, expect, vi } from 'vitest';

vi.mock('next/headers', () => ({
  cookies: () => ({ get: () => undefined }),
}));
vi.mock('@/lib/db/prisma', () => ({
  prisma: { user: { findUnique: vi.fn() } },
}));

import { hashPassword, verifyPassword } from '@/lib/auth/password';
import { signSessionToken, verifySessionToken } from '@/lib/auth/session';

describe('Authentication & Session Token Security', () => {
  it('hashes and securely verifies passwords via production helpers', async () => {
    const rawPassword = 'SecurePassword@123';
    const hash = await hashPassword(rawPassword);

    expect(hash).not.toBe(rawPassword);
    expect(await verifyPassword(rawPassword, hash)).toBe(true);
    expect(await verifyPassword('WrongPassword', hash)).toBe(false);
  });

  it('signs and verifies JWT session tokens with role claims via session module', () => {
    const payload = {
      userId: 'user_123',
      email: 'citizen@grievance.gov.in',
      role: 'CITIZEN' as const,
      name: 'Amit Patel',
    };

    const token = signSessionToken(payload);
    expect(token).toBeDefined();

    const decoded = verifySessionToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded?.userId).toBe('user_123');
    expect(decoded?.role).toBe('CITIZEN');
  });

  it('returns null for tampered or forged JWT tokens', () => {
    const validToken = signSessionToken({
      userId: 'admin_1',
      email: 'admin@grievance.gov.in',
      role: 'ADMIN',
      name: 'Admin',
    });
    const forgedToken = validToken + 'tampered';

    expect(verifySessionToken(forgedToken)).toBeNull();
  });
});

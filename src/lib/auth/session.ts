import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import type { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { AuthUser, Role } from '@/types';

const DEV_FALLBACK_SECRET = 'academic-demo-jwt-secret-key-super-secure-min-32-chars-2026';

function getJwtSecret(): string {
  const configured = process.env.JWT_SECRET;
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET environment variable must be configured in production (min 16 chars)');
  }
  return DEV_FALLBACK_SECRET;
}

export const AUTH_COOKIE_NAME = 'grievance_session_token';

export interface TokenPayload {
  userId: string;
  email: string;
  role: Role;
  name: string;
}

export function signSessionToken(payload: TokenPayload): string {
  const expiresIn = (process.env.JWT_EXPIRES_IN || '7d') as jwt.SignOptions['expiresIn'];
  return jwt.sign(payload, getJwtSecret(), { algorithm: 'HS256', expiresIn });
}

export function verifySessionToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] }) as TokenPayload;
  } catch {
    return null;
  }
}

/**
 * Retrieves the currently authenticated user from the request cookie session.
 * Rejects deactivated officers automatically.
 */
export async function getSessionUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    if (!token) return null;

    const decoded = verifySessionToken(token);
    if (!decoded || !decoded.userId) return null;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        officerProfile: {
          select: {
            id: true,
            departmentId: true,
            employeeId: true,
            active: true,
            department: {
              select: {
                id: true,
                code: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!user) return null;

    // Deactivated officers cannot authenticate or access protected resources
    if (user.role === 'OFFICER' && (!user.officerProfile || !user.officerProfile.active)) {
      return null;
    }

    return user as AuthUser;
  } catch {
    return null;
  }
}

/**
 * Sets or clears the HTTP-only JWT session cookie on an API response.
 */
export function setSessionCookie(response: NextResponse, token: string): void {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

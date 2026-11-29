// Next.js Route Handler (POST /api/auth/logout): clears the httpOnly JWT session cookie.
import { NextResponse } from 'next/server';
import { clearSessionCookie } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: 'Logged out successfully',
  });
  clearSessionCookie(response);
  return response;
}

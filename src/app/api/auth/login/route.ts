// Next.js Route Handler (POST /api/auth/login): verifies credentials, issues a signed JWT, and sets an httpOnly session cookie.
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { verifyPassword } from '@/lib/auth/password';
import { setSessionCookie, signSessionToken } from '@/lib/auth/session';
import { logAuditEvent } from '@/lib/audit';

export const dynamic = 'force-dynamic';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const result = loginSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { email, password } = result.data;
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: { officerProfile: { include: { department: true } } },
    });

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    if (user.role === 'OFFICER' && (!user.officerProfile || !user.officerProfile.active)) {
      return NextResponse.json(
        { success: false, error: 'Officer account is inactive. Contact a system administrator.' },
        { status: 403 }
      );
    }

    const token = signSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    await logAuditEvent({
      actorId: user.id,
      action: 'USER_LOGIN',
      entityType: 'User',
      entityId: user.id,
      metadata: { role: user.role, email: user.email },
      ipAddress: req.headers.get('x-forwarded-for') || req.ip,
    });

    const redirectUrl =
      user.role === 'ADMIN' ? '/admin' : user.role === 'OFFICER' ? '/officer' : '/citizen';

    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        officerProfile: user.officerProfile,
      },
      redirectUrl,
    });

    setSessionCookie(response, token);
    return response;
  } catch (error: unknown) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server authentication error' },
      { status: 500 }
    );
  }
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import { Landmark, LogIn, UserCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Login failed');
      }

      router.push(data.redirectUrl || '/citizen');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to authenticate');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
  };

  return (
    <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#fafafa]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gov-900 text-white">
            <Landmark className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            Sign in to JanSetu
          </h1>
          <p className="text-xs text-ink-secondary">
            Citizen, department officer, and administrator access
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Account credentials</CardTitle>
            <CardDescription>Enter your email and password to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="danger" title="Authentication error">
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email address"
                type="email"
                autoComplete="email"
                placeholder="name@grievance.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                label="Password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>
                <LogIn className="h-4 w-4" strokeWidth={1.5} />
                <span>Sign in</span>
              </Button>
            </form>

            <div className="pt-2 text-center text-xs text-ink-secondary">
              Need a citizen account?{' '}
              <Link href="/register" className="text-gov-900 font-medium hover:underline">
                Register here
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Quick Demo Credentials */}
        <div className="rounded-xl border border-dashed border-black/15 bg-white p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-ink">
            <UserCheck className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <span>Evaluation account autofill</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleFillDemo('citizen@grievance.gov.in', 'Citizen@123')}
              className="text-left p-2.5 rounded-lg bg-neutral-50 border border-black/[0.08] hover:bg-neutral-100 text-xs transition-colors duration-150"
            >
              <span className="font-medium text-ink block">Citizen</span>
              <span className="text-xs text-ink-muted block truncate">Amit Patel</span>
            </button>

            <button
              type="button"
              onClick={() => handleFillDemo('officer.pwd@grievance.gov.in', 'Officer@123')}
              className="text-left p-2.5 rounded-lg bg-neutral-50 border border-black/[0.08] hover:bg-neutral-100 text-xs transition-colors duration-150"
            >
              <span className="font-medium text-gov-900 block">Officer (PWD)</span>
              <span className="text-xs text-ink-muted block truncate">Er. Rajesh Kumar</span>
            </button>

            <button
              type="button"
              onClick={() => handleFillDemo('admin@grievance.gov.in', 'Admin@123')}
              className="text-left p-2.5 rounded-lg bg-neutral-50 border border-black/[0.08] hover:bg-neutral-100 text-xs transition-colors duration-150"
            >
              <span className="font-medium text-ink block">Admin</span>
              <span className="text-xs text-ink-muted block truncate">Dr. Ramesh Sharma</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

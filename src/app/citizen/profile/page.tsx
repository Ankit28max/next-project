import React from 'react';
import { getSessionUser } from '@/lib/auth/session';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, ShieldCheck, User } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-medium tracking-tight text-ink">Profile</h1>
        <p className="text-xs text-ink-secondary">
          Registered identity and contact details
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-sm">Account details</CardTitle>
            <Badge variant="default">
              {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="flex items-center gap-3 p-3.5 rounded-lg bg-neutral-50 border border-black/[0.06]">
            <User className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
            <div>
              <span className="text-ink-muted block">Full name</span>
              <span className="font-medium text-ink text-sm">{user.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-lg bg-neutral-50 border border-black/[0.06]">
            <Mail className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
            <div>
              <span className="text-ink-muted block">Email address</span>
              <span className="font-mono text-ink">{user.email}</span>
            </div>
          </div>

          {user.phone && (
            <div className="flex items-center gap-3 p-3.5 rounded-lg bg-neutral-50 border border-black/[0.06]">
              <Phone className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
              <div>
                <span className="text-ink-muted block">Mobile phone</span>
                <span className="font-mono text-ink">{user.phone}</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-emerald-900 bg-emerald-50/80 p-3.5 rounded-lg border border-emerald-200/80">
            <ShieldCheck className="h-4 w-4 text-emerald-700 flex-shrink-0" strokeWidth={1.5} />
            <span>Account verified for municipal grievance submission.</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

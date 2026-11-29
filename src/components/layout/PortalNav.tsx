'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Activity,
  BarChart3,
  Bell,
  Building2,
  CheckSquare,
  FilePlus2,
  FileText,
  FolderGit2,
  Inbox,
  LayoutDashboard,
  ListFilter,
  User,
  Users2,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { Role } from '@/types';

interface NavConfig {
  label: string;
  barLabel?: string;
  dark: boolean;
  items: Array<{ label: string; href: string; icon: LucideIcon; exact?: boolean }>;
}

const NAV_BY_ROLE: Record<Role, NavConfig> = {
  CITIZEN: {
    label: 'Citizen workspace',
    dark: false,
    items: [
      { label: 'Overview', href: '/citizen', icon: LayoutDashboard, exact: true },
      { label: 'File grievance', href: '/citizen/submit', icon: FilePlus2 },
      { label: 'My grievances', href: '/citizen/complaints', icon: ListFilter },
      { label: 'Notifications', href: '/citizen/notifications', icon: Bell },
      { label: 'Profile', href: '/citizen/profile', icon: User },
    ],
  },
  OFFICER: {
    label: 'Officer workspace',
    barLabel: 'Officer workspace',
    dark: true,
    items: [
      { label: 'Overview', href: '/officer', icon: Inbox, exact: true },
      { label: 'Complaints queue', href: '/officer/complaints', icon: CheckSquare },
      { label: 'Department workload', href: '/officer/workload', icon: BarChart3 },
    ],
  },
  ADMIN: {
    label: 'Administrator console',
    barLabel: 'Administrator',
    dark: true,
    items: [
      { label: 'Overview', href: '/admin', icon: LayoutDashboard, exact: true },
      { label: 'Grievances', href: '/admin/complaints', icon: FileText },
      { label: 'Departments', href: '/admin/departments', icon: Building2 },
      { label: 'Officers', href: '/admin/officers', icon: Users2 },
      { label: 'Users', href: '/admin/users', icon: FolderGit2 },
      { label: 'Routing rules', href: '/admin/routing', icon: Workflow },
      { label: 'Audit log', href: '/admin/audit', icon: Activity },
    ],
  },
};

export function PortalNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const config = NAV_BY_ROLE[role];

  return (
    <div
      className={
        config.dark
          ? 'bg-[#181d26] text-white border-b border-white/10'
          : 'bg-white border-b border-black/[0.08]'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 gap-4">
          <nav aria-label={config.label} className="flex items-center gap-1 overflow-x-auto">
            {config.items.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 h-9 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150',
                    config.dark
                      ? isActive
                        ? 'bg-white/[0.12] text-white'
                        : 'text-[#a3acb9] hover:text-white hover:bg-white/[0.06]'
                      : isActive
                        ? 'bg-gov-900 text-white'
                        : 'text-ink-secondary hover:text-ink hover:bg-black/[0.04]'
                  )}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {config.barLabel && (
            <span className="hidden sm:inline font-mono text-xs text-[#9aa3b2]">
              {config.barLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

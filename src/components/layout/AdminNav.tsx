'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Activity,
  Building2,
  FileText,
  FolderGit2,
  LayoutDashboard,
  Users2,
  Workflow,
} from 'lucide-react';

export function AdminNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Grievances', href: '/admin/complaints', icon: FileText },
    { label: 'Departments', href: '/admin/departments', icon: Building2 },
    { label: 'Officers', href: '/admin/officers', icon: Users2 },
    { label: 'Users', href: '/admin/users', icon: FolderGit2 },
    { label: 'Routing rules', href: '/admin/routing', icon: Workflow },
    { label: 'Audit log', href: '/admin/audit', icon: Activity },
  ];

  return (
    <div className="bg-[#181d26] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 gap-4">
          <nav aria-label="Administrator console" className="flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 h-9 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150',
                    isActive
                      ? 'bg-white/[0.12] text-white'
                      : 'text-[#a3acb9] hover:text-white hover:bg-white/[0.06]'
                  )}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <span className="hidden sm:inline font-mono text-xs text-[#9aa3b2]">
            Administrator
          </span>
        </div>
      </div>
    </div>
  );
}

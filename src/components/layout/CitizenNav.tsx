'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Bell, FilePlus2, LayoutDashboard, ListFilter, User } from 'lucide-react';

export function CitizenNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Overview', href: '/citizen', icon: LayoutDashboard },
    { label: 'File grievance', href: '/citizen/submit', icon: FilePlus2 },
    { label: 'My grievances', href: '/citizen/complaints', icon: ListFilter },
    { label: 'Notifications', href: '/citizen/notifications', icon: Bell },
    { label: 'Profile', href: '/citizen/profile', icon: User },
  ];

  return (
    <div className="bg-white border-b border-black/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Citizen workspace" className="flex items-center gap-1 overflow-x-auto py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/citizen'
                ? pathname === '/citizen'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 h-9 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150',
                  isActive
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
      </div>
    </div>
  );
}

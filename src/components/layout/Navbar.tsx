'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AuthUser } from '@/types';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Landmark, LogOut, Menu, User, X } from 'lucide-react';

interface NavbarProps {
  user: AuthUser | null;
}

export function Navbar({ user }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    setMobileOpen(false);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  const getPortalLink = () => {
    if (!user) return '/login';
    if (user.role === 'ADMIN') return '/admin';
    if (user.role === 'OFFICER') return '/officer';
    return '/citizen';
  };

  const navLinks = [
    { href: '/track', label: 'Track case' },
    { href: '/how-it-works', label: 'How it works' },
    { href: '/about', label: 'About' },
  ];

  const portalLink = getPortalLink();
  const isPublicWarm = pathname === '/' || pathname === '/about' || pathname === '/how-it-works' || pathname === '/track';

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-black/[0.08] backdrop-blur-sm',
        isPublicWarm ? 'bg-paper/95' : 'bg-white/95'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setMobileOpen(false)}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gov-900 text-white">
              <Landmark className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <span className="text-base font-semibold tracking-tight text-ink leading-none">
              JanSetu
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm text-ink-secondary">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'transition-colors duration-150 hover:text-ink',
                    active && 'text-ink font-medium'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            {user && (
              <Link
                href={portalLink}
                className={cn(
                  'transition-colors duration-150 hover:text-ink',
                  pathname.startsWith(portalLink) ? 'text-gov-900 font-medium' : 'text-ink font-medium'
                )}
              >
                My portal
              </Link>
            )}
          </nav>

          {/* Desktop Auth Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  href={portalLink}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/[0.03] border border-black/[0.08] text-xs font-medium text-ink hover:bg-black/[0.06] transition-colors duration-150"
                >
                  <User className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span>{user.name}</span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
                  </span>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span>Log out</span>
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150 px-2 py-1.5"
                >
                  Sign in
                </Link>
                <Link href="/register" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 text-ink hover:bg-black/[0.04] transition-colors duration-150"
          >
            {mobileOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className={cn('md:hidden border-t border-black/[0.08] px-4 py-4 space-y-3', isPublicWarm ? 'bg-paper' : 'bg-white')}>
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm text-ink-secondary hover:text-ink hover:bg-black/[0.04] transition-colors',
                  pathname === item.href && 'text-ink font-medium bg-black/[0.04]'
                )}
              >
                {item.label}
              </Link>
            ))}
            {user && (
              <Link
                href={portalLink}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gov-900 hover:bg-black/[0.04] transition-colors"
              >
                My portal ({user.role.charAt(0) + user.role.slice(1).toLowerCase()})
              </Link>
            )}
          </nav>

          <div className="pt-3 border-t border-black/[0.08] flex flex-col gap-2">
            {user ? (
              <>
                <div className="px-3 py-1.5 text-xs text-ink-muted">
                  Signed in as <span className="font-medium text-ink">{user.name}</span>
                </div>
                <Button variant="outline" size="sm" onClick={handleLogout} className="w-full justify-center">
                  <LogOut className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span>Log out</span>
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className={buttonVariants({ variant: 'outline', size: 'sm', className: 'flex-1' })}
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className={buttonVariants({ variant: 'primary', size: 'sm', className: 'flex-1' })}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

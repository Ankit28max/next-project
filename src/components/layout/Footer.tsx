import React from 'react';
import Link from 'next/link';
import { Landmark, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-black/[0.08] bg-[#181d26] text-[#c5ccd6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gov-800 text-white">
                <Landmark className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="text-base font-medium tracking-tight">JanSetu</span>
            </div>
            <p className="text-sm text-[#9aa3b2] max-w-md leading-relaxed">
              Municipal grievance registry for reporting road, water, lighting, and sanitation faults with automated department routing, duplicate clustering, and advisory risk checks.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#9aa3b2]">
              <Shield className="h-4 w-4 text-[#9aa3b2] flex-shrink-0" strokeWidth={1.5} />
              <span>Advisory risk scoring only — no automated rejections or biometric tracking</span>
            </div>
          </div>

          {/* Column 2: Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-white">Portals</h4>
            <ul className="space-y-2 text-sm text-[#9aa3b2]">
              <li>
                <Link href="/track" className="hover:text-white transition-colors duration-150">
                  Track a reference number
                </Link>
              </li>
              <li>
                <Link href="/citizen" className="hover:text-white transition-colors duration-150">
                  Citizen portal
                </Link>
              </li>
              <li>
                <Link href="/officer" className="hover:text-white transition-colors duration-150">
                  Department officer queue
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors duration-150">
                  Administrator console
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Documentation */}
          <div className="space-y-3">
            <h4 className="text-xs font-medium text-white">Methodology</h4>
            <ul className="space-y-2 text-sm text-[#9aa3b2]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors duration-150">
                  System architecture
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors duration-150">
                  Duplicate and risk model
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors duration-150">
                  Staff and demo sign in
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7d8797]">
          <p>© {new Date().getFullYear()} JanSetu — Smart Grievance Redressal System</p>
          <p>Next.js, Prisma, PostgreSQL &amp; OpenStreetMap</p>
        </div>
      </div>
    </footer>
  );
}

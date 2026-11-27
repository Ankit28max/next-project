import React from 'react';
import { Brain, CheckCircle2, Eye, Lock, Scale, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex-1 bg-paper text-ink py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Title */}
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-ink-muted">System architecture</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-tight text-ink">
            About the JanSetu municipal grievance registry
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Built to reduce misrouting delays, duplicate field dispatches, and spam submissions in municipal civic governance through transparent, inspectable triage pipelines.
          </p>
        </div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-black/[0.08] bg-paper-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-ink font-medium text-base">
              <Scale className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
              <h2>The civic governance challenge</h2>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Municipal portals receive hundreds of civic complaints each week. Traditional queues stall on three recurring bottlenecks:
            </p>
            <ul className="space-y-2 text-sm text-ink-secondary list-disc list-inside leading-relaxed">
              <li>Manual rerouting when citizens pick an incorrect department.</li>
              <li>Duplicate fatigue when many residents report the same pothole or pipeline burst.</li>
              <li>Spam, reused stock images, and test submissions draining field capacity.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-black/[0.08] bg-paper-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-ink font-medium text-base">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" strokeWidth={1.5} />
              <h2>Architectural approach</h2>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">
              JanSetu processes every incoming docket through three inspectable stages:
            </p>
            <ul className="space-y-2 text-sm text-ink-secondary list-disc list-inside leading-relaxed">
              <li><strong className="font-medium text-ink">Taxonomy classification:</strong> Maps descriptions and evidence to civic categories, priority levels, and departments.</li>
              <li><strong className="font-medium text-ink">Multi-signal duplicate clustering:</strong> Combines Haversine proximity, token overlap, category agreement, and image hashes.</li>
              <li><strong className="font-medium text-ink">Advisory risk scoring:</strong> Surfaces anomaly indicators for officer verification without automated citizen penalties.</li>
            </ul>
          </div>
        </div>

        {/* Ethical Safeguards */}
        <div className="rounded-2xl border border-black/[0.08] bg-paper-card p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-medium text-ink flex items-center gap-2">
            <Shield className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <span>Ethics, privacy, and design safeguards</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-ink-secondary">
            <div className="space-y-2">
              <h3 className="font-medium text-ink flex items-center gap-2 text-sm">
                <Eye className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Zero facial biometrics</span>
              </h3>
              <p className="text-xs leading-relaxed">
                Analysis focuses solely on civic infrastructure objects (roads, pipes, lights, sanitation). No facial recognition or demographic inference is performed.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-ink flex items-center gap-2 text-sm">
                <Brain className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Human-in-the-loop review</span>
              </h3>
              <p className="text-xs leading-relaxed">
                Fraud risk scores and duplicate correlations are strictly advisory. No complaint is ever deleted or rejected automatically by the pipeline.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-ink flex items-center gap-2 text-sm">
                <Lock className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Role-scoped access</span>
              </h3>
              <p className="text-xs leading-relaxed">
                Citizens view only their own filings and public progress updates. Internal officer notes and fraud telemetry remain restricted to authorized staff.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Stack Summary */}
        <div className="rounded-xl border border-black/[0.08] bg-paper-raised/60 p-6 text-xs text-ink-secondary space-y-2">
          <p className="font-medium text-ink">Technical overview</p>
          <p><strong className="font-medium text-ink">System:</strong> Smart Grievance Redressal &amp; Fake Complaint Detection System (JanSetu)</p>
          <p><strong className="font-medium text-ink">Stack:</strong> Next.js App Router (TypeScript), Prisma ORM, PostgreSQL, Tailwind CSS, Leaflet &amp; OpenStreetMap</p>
          <p><strong className="font-medium text-ink">AI providers:</strong> Zero-cost deterministic academic classifier &amp; optional Google Gemini provider</p>
        </div>
      </div>
    </div>
  );
}

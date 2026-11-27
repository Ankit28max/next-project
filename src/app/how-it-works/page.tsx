import React from 'react';
import {
  Camera,
  CheckCircle2,
  CopyCheck,
  Route,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      step: '01',
      title: 'Citizen submission and evidence capture',
      desc: 'Citizens enter complaint details, upload photo evidence (verified by file signature and size), and place a pin on the Leaflet OpenStreetMap map or capture GPS coordinates.',
      icon: Camera,
    },
    {
      step: '02',
      title: 'Category classification and priority analysis',
      desc: 'The classifier evaluates domain markers to predict the civic category (Roads, Water, Electricity, Sanitation, Drainage), compute confidence, and determine initial priority.',
      icon: Route,
    },
    {
      step: '03',
      title: 'Multi-signal duplicate detection',
      desc: 'Queries nearby active complaints within a 2 km Haversine radius, comparing description token overlap, category agreement, and SHA-256 photo hashes to compute a combined duplicate score.',
      icon: CopyCheck,
    },
    {
      step: '04',
      title: 'Advisory risk scoring',
      desc: 'Checks five anomaly vectors: reused evidence photos across accounts, keyboard-smash spam patterns, brief descriptions, category mismatches, and rapid submission bursts on a 0–100 scale.',
      icon: ShieldAlert,
    },
    {
      step: '05',
      title: 'Department routing and workload balancing',
      desc: 'Routes each docket to the responsible municipal department (PWD, Water, Health, Electricity) and assigns it to the active officer carrying the fewest open cases.',
      icon: UserCheck,
    },
    {
      step: '06',
      title: 'Officer review and public redressal',
      desc: 'Department officers inspect evidence and linked duplicates, advance the status through field progress to resolution, and publish public resolution remarks to the citizen timeline.',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="flex-1 bg-paper text-ink py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-ink-muted">Verification pipeline</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-tight text-ink">
            How the JanSetu redressal pipeline works
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Every grievance moves through six transparent stages from citizen filing to municipal field resolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-xl border border-black/[0.08] bg-paper-card p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-ink-muted">
                    Step {item.step}
                  </span>
                  <Icon className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                </div>
                <h2 className="text-base font-medium text-ink">{item.title}</h2>
                <p className="text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Duplicate detection formula */}
        <div className="rounded-2xl border border-black/[0.09] bg-paper-card p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-medium text-ink flex items-center gap-2">
            <CopyCheck className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <span>Duplicate detection scoring formula</span>
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Rather than relying on a single signal, JanSetu computes a weighted multi-signal similarity score scaled by temporal proximity:
          </p>
          <div className="p-4 bg-paper rounded-lg border border-black/[0.08] font-mono text-xs text-ink overflow-x-auto tabular-nums">
            Combined Score = ((0.35 × TextSim) + (0.35 × GeoSim) + (0.15 × CategoryMatch) + (0.15 × ImageSim)) × TemporalDecayFactor
          </div>
          <p className="text-xs text-ink-secondary leading-relaxed">
            <strong className="font-medium text-ink">GeoSim</strong> uses the Haversine great-circle distance over WGS84 coordinates (within 2 km), and <strong className="font-medium text-ink">TemporalDecayFactor</strong> tapers similarity linearly over a 60-day window.
          </p>
        </div>
      </div>
    </div>
  );
}

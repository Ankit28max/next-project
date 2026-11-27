import React from 'react';
import { FraudRiskBadge } from '@/components/ui/badge';
import { FraudRiskLevel } from '@/types';
import { AlertCircle, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';

interface FraudRiskMeterProps {
  score?: number | null;
  level?: FraudRiskLevel | null;
  reasons?: string[] | null;
  recommendedAction?: string | null;
  showOfficerControls?: boolean;
}

export function FraudRiskMeter({
  score = 10,
  level = 'LOW',
  reasons = [],
  recommendedAction,
  showOfficerControls = false,
}: FraudRiskMeterProps) {
  const currentScore = score ?? 10;
  const currentLevel = level ?? 'LOW';

  const getColorClasses = () => {
    if (currentLevel === 'HIGH') return { bar: 'bg-red-600', text: 'text-red-900', bg: 'bg-red-50/80 border-red-200/80' };
    if (currentLevel === 'MEDIUM') return { bar: 'bg-amber-600', text: 'text-amber-900', bg: 'bg-amber-50/80 border-amber-200/80' };
    return { bar: 'bg-emerald-600', text: 'text-emerald-900', bg: 'bg-emerald-50/80 border-emerald-200/80' };
  };

  const colors = getColorClasses();

  return (
    <div className="rounded-xl border border-black/[0.08] bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <h4 className="text-sm font-medium text-ink">
            Advisory risk assessment
          </h4>
        </div>
        <FraudRiskBadge level={currentLevel} score={currentScore} />
      </div>

      {/* Visual meter bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-ink-secondary font-mono tabular-nums">
          <span>Score: {currentScore}/100</span>
          <span>Level: {currentLevel.charAt(0) + currentLevel.slice(1).toLowerCase()}</span>
        </div>
        <div className="h-2 w-full rounded-full bg-neutral-100 overflow-hidden">
          <div
            className={`h-full transition-[width] duration-500 ease-civic ${colors.bar}`}
            style={{ width: `${Math.min(100, Math.max(0, currentScore))}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-ink-muted font-mono tabular-nums">
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
      </div>

      {/* Identified flags list */}
      {reasons && reasons.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-black/[0.06]">
          <p className="text-xs font-medium text-ink">
            Evaluation signals
          </p>
          <ul className="space-y-1.5">
            {reasons.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-ink-secondary leading-relaxed">
                {currentLevel === 'HIGH' ? (
                  <AlertCircle className="h-4 w-4 text-red-700 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                ) : currentLevel === 'MEDIUM' ? (
                  <AlertTriangle className="h-4 w-4 text-amber-700 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                ) : (
                  <CheckCircle className="h-4 w-4 text-emerald-700 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                )}
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommended Officer Action */}
      {recommendedAction && (
        <div className={`p-3 rounded-lg text-xs border ${colors.bg} ${colors.text} leading-relaxed`}>
          <span className="font-medium">Recommended check: </span>
          {recommendedAction}
        </div>
      )}

      {showOfficerControls && currentLevel !== 'LOW' && (
        <p className="text-xs text-ink-secondary bg-neutral-50 border border-black/[0.06] rounded-lg px-3 py-2 leading-relaxed">
          Use the action console to request citizen clarification (<span className="font-mono">Awaiting citizen response</span>) or log an internal field verification note before rejecting any case.
        </p>
      )}

      {/* Civic Transparency & Ethics Note */}
      <p className="text-xs text-ink-muted leading-relaxed border-t border-black/[0.06] pt-3">
        Advisory indicator for officer verification only. Submissions are never rejected automatically and no biometric data is collected.
      </p>
    </div>
  );
}

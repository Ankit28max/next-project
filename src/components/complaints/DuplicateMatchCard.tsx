import React from 'react';
import Link from 'next/link';
import { CopyCheck, ExternalLink, MapPin } from 'lucide-react';
import { Badge, DocketStamp } from '@/components/ui/badge';

export interface DuplicateMatchItem {
  id?: string;
  matchedComplaintId: string;
  referenceNumber?: string;
  title?: string;
  combinedScore: number;
  textSimilarity?: number;
  imageSimilarity?: number;
  geographicDistanceKm?: number;
  matchReason?: string;
  createdAt?: string;
}

interface DuplicateMatchCardProps {
  matches: DuplicateMatchItem[];
  basePath?: string;
}

export function DuplicateMatchCard({ matches, basePath = '/officer/complaints' }: DuplicateMatchCardProps) {
  if (!matches || matches.length === 0) {
    return (
      <div className="rounded-xl border border-black/[0.08] bg-white p-5 space-y-1.5">
        <div className="flex items-center gap-2">
          <CopyCheck className="h-4 w-4 text-emerald-700" strokeWidth={1.5} />
          <h4 className="text-sm font-medium text-ink">No duplicate complaints found</h4>
        </div>
        <p className="text-xs text-ink-secondary">
          Multi-signal analysis indicates this is a distinct civic report.
        </p>
      </div>
    );
  }

  const sortedMatches = [...matches].sort((a, b) => b.combinedScore - a.combinedScore);
  const highestScore = Math.round(sortedMatches[0].combinedScore * 100);

  return (
    <div className="rounded-xl border border-amber-200/90 bg-amber-50/40 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CopyCheck className="h-4 w-4 text-amber-800" strokeWidth={1.5} />
          <h4 className="text-sm font-medium text-ink">
            Linked duplicate candidates ({sortedMatches.length})
          </h4>
        </div>
        <Badge variant="warning" className="tabular-nums">
          Top similarity: {highestScore}%
        </Badge>
      </div>

      <p className="text-xs text-ink-secondary leading-relaxed">
        Multiple reports may describe the same incident. Review linked cases to coordinate a single field dispatch.
      </p>

      <div className="space-y-3">
        {sortedMatches.map((match, idx) => (
          <div
            key={match.matchedComplaintId || idx}
            className="rounded-lg border border-black/[0.08] bg-white p-4 space-y-2 hover:border-black/20 transition-colors duration-150"
          >
            <div className="flex items-center justify-between gap-2">
              <DocketStamp referenceNumber={match.referenceNumber || 'Linked docket'} />
              <span className="font-mono text-xs font-medium tabular-nums text-amber-800">
                {Math.round(match.combinedScore * 100)}% match
              </span>
            </div>

            {match.title && (
              <p className="text-sm font-medium text-ink line-clamp-1">{match.title}</p>
            )}

            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted font-mono tabular-nums">
              {match.geographicDistanceKm != null && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                  {match.geographicDistanceKm < 1
                    ? `${Math.round(match.geographicDistanceKm * 1000)} m away`
                    : `${match.geographicDistanceKm.toFixed(2)} km away`}
                </span>
              )}
              {match.textSimilarity != null && (
                <span>Text: {Math.round(match.textSimilarity * 100)}%</span>
              )}
              {match.imageSimilarity != null && match.imageSimilarity > 0 && (
                <span className="text-gov-800 font-medium">
                  Image: {Math.round(match.imageSimilarity * 100)}%
                </span>
              )}
            </div>

            {match.matchReason && (
              <p className="text-xs text-ink-secondary bg-neutral-50 border border-black/[0.06] px-2.5 py-2 rounded leading-relaxed">
                <strong className="font-medium text-ink">Signals:</strong> {match.matchReason}
              </p>
            )}

            <div className="pt-1 flex justify-end">
              <Link
                href={`${basePath}/${match.matchedComplaintId}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-gov-900 hover:underline"
              >
                <span>Inspect case</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

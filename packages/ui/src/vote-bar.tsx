import React from "react";

export interface VoteBarProps {
  /** Display label for this option. */
  label: string;
  /** Number of votes for this option. */
  votes: number;
  /** Total votes across all options (used to compute share). */
  totalVotes: number;
  className?: string;
}

/**
 * VoteBar  -  label, vote count, and share of total rendered as a bar.
 * Displays percentage when totalVotes > 0, otherwise shows an empty bar.
 */
export function VoteBar({ label, votes, totalVotes, className = "" }: VoteBarProps) {
  const safeVotes = Math.max(0, votes);
  const safeTotal = Math.max(0, totalVotes);
  const pct = safeTotal > 0 ? Math.round((safeVotes / safeTotal) * 100) : 0;

  return (
    <div className={`flex flex-col gap-1 w-full ${className}`} role="group" aria-label={label}>
      {/* Label row */}
      <div className="flex justify-between items-baseline gap-2 min-w-0">
        <span className="text-sm font-medium text-gray-800 truncate">{label}</span>
        <span className="text-xs text-gray-500 shrink-0">
          {safeVotes} {safeVotes === 1 ? "vote" : "votes"} &middot; {pct}%
        </span>
      </div>

      {/* Bar track */}
      <div
        role="presentation"
        aria-hidden="true"
        className="w-full h-4 rounded-full bg-gray-200 overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-orange-400 transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

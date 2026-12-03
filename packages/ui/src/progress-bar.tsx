import React from "react";

export interface ProgressBarProps {
  /** Number of items found/completed. */
  found: number;
  /** Total number of items. */
  total: number;
  /** Optional custom label. If not provided, shows "X / Y found". */
  label?: string;
  className?: string;
}

/**
 * ProgressBar  -  found/total with a text label.
 * Uses the native <progress> element for accessibility, overlaid with a
 * styled visual bar via a wrapper div so Tailwind classes apply uniformly.
 */
export function ProgressBar({
  found,
  total,
  label,
  className = "",
}: ProgressBarProps) {
  const safeFound = Math.max(0, Math.min(found, total));
  const pct = total > 0 ? (safeFound / total) * 100 : 0;
  const defaultLabel = `${safeFound} / ${total} found`;
  const displayLabel = label || defaultLabel;

  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      <div className="flex justify-between items-baseline gap-2 min-w-0 overflow-hidden">
        <span className="text-sm font-medium text-gray-700 truncate min-w-0">{displayLabel}</span>
        {found === total && total > 0 && (
          <span className="text-xs text-green-700 font-semibold shrink-0">Complete!</span>
        )}
      </div>

      {/* Accessible progress element hidden visually; custom bar below */}
      <progress
        value={safeFound}
        max={total}
        aria-label={displayLabel}
        className="sr-only"
      />

      {/* Visual bar */}
      <div
        role="presentation"
        aria-hidden="true"
        className="w-full h-3 rounded-full bg-gray-200 overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-orange-500 transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

import Image from "next/image";
import { Costume } from "@/lib/costumes";

/** Category badge colour mapping (matches CostumeCard). */
const CATEGORY_STYLES: Record<string, string> = {
  Funniest: "bg-yellow-100 text-yellow-800 border border-yellow-300",
  Scariest: "bg-red-100 text-red-800 border border-red-300",
  "Most Creative": "bg-purple-100 text-purple-800 border border-purple-300",
};

/** Rank medal colours for positions 1-3. */
const RANK_STYLES: Record<number, { text: string; ring: string }> = {
  1: { text: "text-yellow-600 font-extrabold", ring: "ring-2 ring-yellow-400" },
  2: { text: "text-gray-500 font-bold", ring: "ring-2 ring-gray-300" },
  3: { text: "text-amber-600 font-bold", ring: "ring-2 ring-amber-400" },
};

export interface ResultsBarProps {
  costume: Costume;
  /** 1-based position in the ranking. */
  rank: number;
  /** Vote count of the first-place costume, used to calculate bar width. */
  maxVotes: number;
}

/**
 * ResultsBar
 *
 * A single row in the results ranking. Shows:
 *   - Rank number (medal colour for top 3)
 *   - Costume thumbnail image
 *   - Name and category badge
 *   - Vote count
 *   - A visual bar whose width is proportional to maxVotes
 *
 * Layout is horizontal and mobile-friendly with no horizontal overflow.
 */
export function ResultsBar({ costume, rank, maxVotes }: ResultsBarProps) {
  const { name, category, image, votes } = costume;
  const badgeClass =
    CATEGORY_STYLES[category] ??
    "bg-gray-100 text-gray-800 border border-gray-300";
  const rankStyle = RANK_STYLES[rank];

  // Bar width as a percentage of the leader's vote count.
  // Always at least 2% so the bar is visible even at 0 votes.
  const barPercent =
    maxVotes > 0 ? Math.max(2, Math.round((votes / maxVotes) * 100)) : 2;

  return (
    <li className="flex items-center gap-3 rounded-xl border border-orange-100 bg-white px-4 py-3 shadow-sm w-full overflow-hidden">
      {/* Rank number */}
      <span
        aria-label={`Rank ${rank}`}
        className={[
          "shrink-0 w-7 text-center text-base tabular-nums",
          rankStyle ? rankStyle.text : "text-gray-400 font-semibold",
        ].join(" ")}
      >
        {rank}
      </span>

      {/* Thumbnail */}
      <div
        className={[
          "relative shrink-0 h-12 w-12 rounded-lg overflow-hidden bg-gray-100",
          rankStyle ? rankStyle.ring : "",
        ].join(" ")}
      >
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="48px"
          unoptimized
        />
      </div>

      {/* Name, category, bar */}
      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-gray-900 truncate">
            {name}
          </span>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${badgeClass}`}
          >
            {category}
          </span>
        </div>

        {/* Vote bar */}
        <div
          role="presentation"
          aria-hidden="true"
          className="h-2 w-full rounded-full bg-orange-100"
        >
          <div
            className="h-2 rounded-full bg-orange-500 transition-[width] duration-500"
            style={{ width: `${barPercent}%` }}
          />
        </div>
      </div>

      {/* Vote count */}
      <span
        aria-label={`${votes} votes`}
        className="shrink-0 text-sm font-semibold tabular-nums text-orange-700 min-w-[2.5rem] text-right"
      >
        {votes}
        <span className="sr-only"> votes</span>
      </span>
    </li>
  );
}

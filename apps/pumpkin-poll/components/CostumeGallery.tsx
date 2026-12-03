"use client";

import { CostumeCard } from "./CostumeCard";
import { useVotes } from "@/lib/useVotes";

/**
 * CostumeGallery
 *
 * Client component that renders the full grid of CostumeCards, wiring up
 * the localStorage-backed vote state.
 *
 * Grid layout:
 *   - 1 column on small screens (< 640 px) - no horizontal scroll at 375 px.
 *   - 2 columns on sm (>= 640 px).
 *   - 3 columns on lg (>= 1024 px).
 */
export function CostumeGallery() {
  const { costumes, hasVoted, vote } = useVotes();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
      {costumes.map((costume) => (
        <CostumeCard
          key={costume.id}
          costume={costume}
          hasVoted={hasVoted(costume.id)}
          onVote={vote}
        />
      ))}
    </div>
  );
}

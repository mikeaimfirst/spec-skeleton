"use client";

import { useVotes } from "@/lib/useVotes";
import { ResultsBar } from "./ResultsBar";

/**
 * ResultsRanking
 *
 * Client component that reads vote state from the useVotes hook and renders
 * an ordered list of costumes sorted by vote count (descending).
 *
 * Because useVotes is backed by React state that updates on every vote call,
 * this component reflects changes immediately without a page reload.
 */
export function ResultsRanking() {
  const { costumes } = useVotes();

  // Sort descending by votes; stable secondary sort by id keeps order
  // deterministic when two costumes share the same count.
  const ranked = [...costumes].sort((a, b) =>
    b.votes !== a.votes ? b.votes - a.votes : a.id.localeCompare(b.id)
  );

  const maxVotes = ranked[0]?.votes ?? 0;

  return (
    <ol
      aria-label="Costume rankings"
      className="flex flex-col gap-3 w-full"
    >
      {ranked.map((costume, index) => (
        <ResultsBar
          key={costume.id}
          costume={costume}
          rank={index + 1}
          maxVotes={maxVotes}
        />
      ))}
    </ol>
  );
}

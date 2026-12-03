"use client";

import { useState, useEffect, useCallback } from "react";
import { SEED_COSTUMES, Costume } from "./costumes";

const STORAGE_KEY_VOTES = "pumpkinpoll:votes";
const STORAGE_KEY_VOTED = "pumpkinpoll:voted";
export const STORAGE_KEY_SUBMITTED = "pumpkinpoll:submitted";

/**
 * Shape stored in localStorage for vote counts.
 * Keys are costume IDs; values are the total vote count.
 */
type VoteMap = Record<string, number>;

/**
 * Shape stored in localStorage for voted flags.
 * Keys are costume IDs; value is true when this browser has voted.
 */
type VotedMap = Record<string, boolean>;

function readSubmittedCostumes(): Costume[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SUBMITTED);
    if (!raw) return [];
    return JSON.parse(raw) as Costume[];
  } catch {
    return [];
  }
}

function readVoteMap(): VoteMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY_VOTES);
    if (!raw) return {};
    return JSON.parse(raw) as VoteMap;
  } catch {
    return {};
  }
}

function readVotedMap(): VotedMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY_VOTED);
    if (!raw) return {};
    return JSON.parse(raw) as VotedMap;
  } catch {
    return {};
  }
}

export interface UseVotesResult {
  /** Costumes with up-to-date vote counts (seed baseline + user votes). */
  costumes: Costume[];
  /** Returns true if the browser has already voted for the given costume ID. */
  hasVoted: (id: string) => boolean;
  /** Record a vote for the given costume ID. No-op if already voted. */
  vote: (id: string) => void;
}

/**
 * useVotes
 *
 * Manages costume vote state backed by localStorage.
 * Seed vote counts are used as the baseline; additional votes cast in this
 * browser are stored in localStorage and merged on load.
 */
export function useVotes(): UseVotesResult {
  const [voteMap, setVoteMap] = useState<VoteMap>({});
  const [votedMap, setVotedMap] = useState<VotedMap>({});
  const [submittedCostumes, setSubmittedCostumes] = useState<Costume[]>([]);

  // Hydrate from localStorage on mount (client only).
  useEffect(() => {
    setVoteMap(readVoteMap());
    setVotedMap(readVotedMap());
    setSubmittedCostumes(readSubmittedCostumes());
  }, []);

  const allCostumes = [...SEED_COSTUMES, ...submittedCostumes];

  const costumes: Costume[] = allCostumes.map((c) => ({
    ...c,
    votes: c.votes + (voteMap[c.id] ?? 0),
  }));

  const hasVoted = useCallback(
    (id: string) => votedMap[id] === true,
    [votedMap]
  );

  const vote = useCallback(
    (id: string) => {
      if (votedMap[id]) return;

      setVoteMap((prev) => {
        const next = { ...prev, [id]: (prev[id] ?? 0) + 1 };
        localStorage.setItem(STORAGE_KEY_VOTES, JSON.stringify(next));
        return next;
      });

      setVotedMap((prev) => {
        const next = { ...prev, [id]: true };
        localStorage.setItem(STORAGE_KEY_VOTED, JSON.stringify(next));
        return next;
      });
    },
    [votedMap]
  );

  return { costumes, hasVoted, vote };
}

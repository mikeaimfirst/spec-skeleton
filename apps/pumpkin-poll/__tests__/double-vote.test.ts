/**
 * double-vote.test.ts
 *
 * Verifies the double-vote guard in useVotes:
 *   - A first vote increments the count and sets hasVoted to true.
 *   - A second vote for the same costume is refused (count stays the same).
 *   - A vote for a different costume succeeds independently.
 */
import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { useVotes } from "../lib/useVotes";
import { SEED_COSTUMES } from "../lib/costumes";

const FIRST_ID = SEED_COSTUMES[0].id;
const FIRST_BASE = SEED_COSTUMES[0].votes;
const SECOND_ID = SEED_COSTUMES[1].id;
const SECOND_BASE = SEED_COSTUMES[1].votes;

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

describe("useVotes - double-vote guard", () => {
  it("first vote increases the count by 1 and marks hasVoted true", async () => {
    const { result } = renderHook(() => useVotes());
    await act(async () => {});

    act(() => {
      result.current.vote(FIRST_ID);
    });

    const target = result.current.costumes.find((c) => c.id === FIRST_ID);
    expect(target!.votes).toBe(FIRST_BASE + 1);
    expect(result.current.hasVoted(FIRST_ID)).toBe(true);
  });

  it("second vote for the same costume is refused - count does not increase again", async () => {
    const { result } = renderHook(() => useVotes());
    await act(async () => {});

    act(() => {
      result.current.vote(FIRST_ID);
    });

    act(() => {
      result.current.vote(FIRST_ID);
    });

    const target = result.current.costumes.find((c) => c.id === FIRST_ID);
    // Still only 1 extra vote above the seed baseline.
    expect(target!.votes).toBe(FIRST_BASE + 1);
    expect(result.current.hasVoted(FIRST_ID)).toBe(true);
  });

  it("voting for a different costume succeeds independently", async () => {
    const { result } = renderHook(() => useVotes());
    await act(async () => {});

    act(() => {
      result.current.vote(FIRST_ID);
    });

    act(() => {
      result.current.vote(SECOND_ID);
    });

    const first = result.current.costumes.find((c) => c.id === FIRST_ID);
    const second = result.current.costumes.find((c) => c.id === SECOND_ID);

    expect(first!.votes).toBe(FIRST_BASE + 1);
    expect(result.current.hasVoted(FIRST_ID)).toBe(true);

    expect(second!.votes).toBe(SECOND_BASE + 1);
    expect(result.current.hasVoted(SECOND_ID)).toBe(true);
  });
});

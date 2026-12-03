/**
 * persistence.test.ts
 *
 * Verifies that useVotes correctly restores vote state and submitted costumes
 * from localStorage on mount, simulating a page reload.
 */
import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { useVotes } from "../lib/useVotes";
import { SEED_COSTUMES } from "../lib/costumes";

// Seed costume used in vote persistence tests.
const SEED_ID = SEED_COSTUMES[0].id; // "costume-001"
const SEED_BASE_VOTES = SEED_COSTUMES[0].votes; // 12

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

describe("useVotes - vote persistence across reload", () => {
  it("restores vote count from localStorage on mount", async () => {
    // Pre-populate localStorage as if one vote was cast in a previous session.
    localStorage.setItem(
      "pumpkinpoll:votes",
      JSON.stringify({ [SEED_ID]: 1 })
    );
    localStorage.setItem(
      "pumpkinpoll:voted",
      JSON.stringify({ [SEED_ID]: true })
    );

    const { result } = renderHook(() => useVotes());

    // After mount the useEffect runs; wait for state updates.
    await act(async () => {});

    const target = result.current.costumes.find((c) => c.id === SEED_ID);
    expect(target).toBeDefined();
    // Stored vote delta (1) should be added on top of the seed baseline.
    expect(target!.votes).toBe(SEED_BASE_VOTES + 1);
  });

  it("restores hasVoted flag from localStorage on mount", async () => {
    localStorage.setItem(
      "pumpkinpoll:votes",
      JSON.stringify({ [SEED_ID]: 1 })
    );
    localStorage.setItem(
      "pumpkinpoll:voted",
      JSON.stringify({ [SEED_ID]: true })
    );

    const { result } = renderHook(() => useVotes());
    await act(async () => {});

    expect(result.current.hasVoted(SEED_ID)).toBe(true);
  });
});

describe("useVotes - submitted costume persistence across reload", () => {
  it("includes submitted costume from localStorage in costumes list", async () => {
    const submitted = {
      id: "submitted-123",
      name: "Test",
      category: "Funniest",
      image: "/placeholder.svg",
      votes: 0,
    };
    localStorage.setItem(
      "pumpkinpoll:submitted",
      JSON.stringify([submitted])
    );

    const { result } = renderHook(() => useVotes());
    await act(async () => {});

    const found = result.current.costumes.find((c) => c.id === "submitted-123");
    expect(found).toBeDefined();
    expect(found!.name).toBe("Test");
    expect(found!.category).toBe("Funniest");
  });

  it("submitted costume vote count is 0 when no extra votes stored", async () => {
    const submitted = {
      id: "submitted-456",
      name: "Another Costume",
      category: "Scariest",
      image: "/placeholder.svg",
      votes: 0,
    };
    localStorage.setItem(
      "pumpkinpoll:submitted",
      JSON.stringify([submitted])
    );

    const { result } = renderHook(() => useVotes());
    await act(async () => {});

    const found = result.current.costumes.find((c) => c.id === "submitted-456");
    expect(found!.votes).toBe(0);
  });
});

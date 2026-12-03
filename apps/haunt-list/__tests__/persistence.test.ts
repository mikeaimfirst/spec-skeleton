/**
 * persistence.test.ts
 *
 * Verifies that ticked items persist across page reload (simulated via
 * localStorage save/load cycle).
 *
 * Validates acceptance criterion: "WHEN the page is reloaded, THEN the ticks
 * are still there."
 */
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { loadFound, saveFound, STORAGE_KEY } from "../lib/storage";

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

describe("HauntList - tick persistence across reload", () => {
  it("saves ticked items to localStorage", () => {
    const found: Record<string, boolean> = {
      "jack-o-lantern": true,
      "fake-spider-web": true,
      "skeleton-decoration": false,
    };

    saveFound(found);

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).toBeDefined();
    
    const parsed = JSON.parse(raw!);
    expect(parsed["jack-o-lantern"]).toBe(true);
    expect(parsed["fake-spider-web"]).toBe(true);
    expect(parsed["skeleton-decoration"]).toBe(false);
  });

  it("restores ticked items from localStorage on mount", () => {
    // Simulate a previous session where user ticked 3 items
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        "jack-o-lantern": true,
        "fake-spider-web": true,
        "cobweb-with-spider": true,
      })
    );

    const loaded = loadFound();

    expect(loaded["jack-o-lantern"]).toBe(true);
    expect(loaded["fake-spider-web"]).toBe(true);
    expect(loaded["cobweb-with-spider"]).toBe(true);
    // Unset items should not appear in the loaded state
    expect(loaded["witch-hat"]).toBeUndefined();
  });

  it("returns empty object when localStorage is empty", () => {
    const loaded = loadFound();
    expect(loaded).toEqual({});
  });

  it("handles malformed localStorage data gracefully", () => {
    localStorage.setItem(STORAGE_KEY, "not-valid-json{{{");

    const loaded = loadFound();
    
    // Should return empty object instead of throwing
    expect(loaded).toEqual({});
  });

  it("preserves tick state through save/load cycle", () => {
    // User ticks multiple items
    const original: Record<string, boolean> = {
      "jack-o-lantern": true,
      "black-cat": true,
      "scarecrow": true,
      "candy-corn": false,
    };

    saveFound(original);

    // Simulate page reload by loading from storage
    const restored = loadFound();

    expect(restored).toEqual(original);
  });

  it("allows partial updates without losing existing ticks", () => {
    // Initial state
    const initial: Record<string, boolean> = {
      "jack-o-lantern": true,
      "fake-spider-web": true,
    };
    saveFound(initial);

    // User ticks additional item
    const loaded = loadFound();
    const updated = { ...loaded, "witch-hat": true };
    saveFound(updated);

    // Verify all ticks persist
    const final = loadFound();
    expect(final["jack-o-lantern"]).toBe(true);
    expect(final["fake-spider-web"]).toBe(true);
    expect(final["witch-hat"]).toBe(true);
  });
});

/**
 * complete-all.test.tsx
 *
 * Verifies that ticking all 12 items triggers the completion banner.
 *
 * Validates acceptance criterion: "WHEN all 12 items are found,
 * THEN the completed state is shown."
 */
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../app/page";
import { HUNT_ITEMS } from "../lib/seedData";

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

describe("HauntList - complete-all state", () => {
  it("shows the completion banner when all 12 items are ticked", () => {
    render(<Home />);

    // Confirm we have exactly 12 items
    expect(HUNT_ITEMS).toHaveLength(12);

    // Completion banner must NOT be visible before any item is ticked
    expect(
      screen.queryByText(/All items found! You completed the hunt!/i)
    ).toBeNull();

    // Tick every item by clicking its checkbox
    for (const item of HUNT_ITEMS) {
      const checkbox = screen.getByRole("checkbox", {
        name: new RegExp(`Mark ${item.name} as found`, "i"),
      });
      fireEvent.click(checkbox);
    }

    // Completion banner must now be visible
    expect(
      screen.getByText(/All items found! You completed the hunt!/i)
    ).toBeDefined();
  });

  it("does not show the completion banner when only some items are ticked", () => {
    render(<Home />);

    // Tick the first 11 items only (one short of complete)
    for (const item of HUNT_ITEMS.slice(0, 11)) {
      const checkbox = screen.getByRole("checkbox", {
        name: new RegExp(`Mark ${item.name} as found`, "i"),
      });
      fireEvent.click(checkbox);
    }

    expect(
      screen.queryByText(/All items found! You completed the hunt!/i)
    ).toBeNull();
  });
});

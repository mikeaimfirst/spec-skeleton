/**
 * storage.ts
 *
 * localStorage helpers for HauntList found-item persistence.
 */

export const STORAGE_KEY = "haunt-list-found";

export function loadFound(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed === "object" && parsed !== null) {
      return parsed as Record<string, boolean>;
    }
  } catch {
    // ignore malformed data
  }
  return {};
}

export function saveFound(found: Record<string, boolean>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // ignore write errors (e.g. private browsing quota)
  }
}

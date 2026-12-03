# Design  -  HauntList

Status: DRAFT  -  pending founder review (2026-12-02).

## Architecture

Next.js App Router app under apps/haunt-list. One main route with the
checklist, progress bar, and share action. Shared components from
packages/ui.

## Components

- HuntItem: name, hint, checkbox state.
- ProgressBar: found / total (packages/ui).
- ShareButton: copies the list as text to the clipboard.

## Data model

- HuntItem: id, name, hint, found.
- Seed data: 12 items with hints (proposal; list to be confirmed).
- Found state: stored in localStorage.

## Testing strategy

- Tick items, reload, confirm ticks persist.
- Tick all items, confirm the completed state shows.
- Copy-as-text check: the copied text lists found and missing items.
- 375px viewport check.
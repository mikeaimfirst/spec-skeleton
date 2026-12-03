# Design  -  PumpkinPoll

Status: DRAFT  -  pending founder review (2026-12-02).

## Architecture

Next.js App Router app under apps/pumpkin-poll. Four routes: /, /vote,
/results, /submit. Shared components come from packages/ui.

## Components

- CostumeCard: image, name, category, vote count, vote button.
- VoteButton: casts one vote; shows the voted state.
- ResultsBar: ranking row with a vote bar (packages/ui VoteBar).

## Data model

- Costume: id, name, category, image, votes.
- Seed data: 6 to 8 sample costumes with local placeholder art.
- Votes: stored in localStorage, one vote per costume per browser.
- Submitted costumes: stored in localStorage alongside the seed data.

## Testing strategy

- Vote once, reload, confirm the voted state persists and the count is kept.
- Try voting twice on the same costume; the second vote is refused.
- 375px viewport check on all four pages.
# Requirements  -  PumpkinPoll

Status: DRAFT  -  pending founder review (2026-12-02).

## One line

A Halloween costume-voting app  -  browse costumes, vote for your favourites,
and see live results.

## Pages

- / gallery: a wall of costume cards (image, name, category, current votes).
- /vote: tap a card to vote; after voting, the card shows the voted state.
- /results: a live ranking ordered by votes.
- /submit: submit your own costume (name, category, one image).

## User stories

- As a visitor, I want to vote without an account, so I can join in seconds.
- As a visitor, I want my vote to count once per costume per browser, so
  results stay fair. (Proposal A  -  pending founder confirmation.)
- As a visitor, I want results to update immediately after I vote.
- As a visitor, I want my voted state to survive a page reload.

## Categories (proposal  -  pending founder confirmation)

Funniest, Scariest, Most Creative.

## Acceptance criteria

- WHEN a visitor votes without logging in, THEN the vote is counted.
- WHEN a vote is cast, THEN the count changes immediately on the page.
- WHEN the page is reloaded, THEN the voted state is still shown.
- WHEN the page is viewed at 375px, THEN there is no horizontal scrolling.
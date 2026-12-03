# PumpkinPoll  -  human-readable spec

Status: DRAFT  -  pending founder review (2026-12-02).
Source: SpecSkeleton spec draft v0.1 (2026-12-01), section 5.

A Halloween costume-voting app  -  browse costumes, vote for your favourites,
and see live results.

Pages: / gallery (costume card wall: image, name, category, votes),
/vote (tap a card to vote, voted state shown after), /results (live ranking
by votes), /submit (submit your own costume: name, category, one image).

Data: costume entries (name, image, category); vote counts.

Voting rule (proposal, pending confirmation): one vote per costume per
browser, stored in localStorage; no login.

Categories (proposal, pending confirmation): Funniest, Scariest,
Most Creative.

Acceptance: vote without login; count changes immediately; voted state
survives reload; no horizontal scrolling at 375px.
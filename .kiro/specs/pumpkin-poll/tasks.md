# Tasks  -  PumpkinPoll

Status: DRAFT  -  pending founder review (2026-12-02).

## Checkpoint 1  -  Gallery and voting

- [x] 1. Build the gallery page with seed costumes and CostumeCard.
- [x] 2. Implement voting with localStorage, one vote per costume per browser.
- [x] 3. Show the voted state on cards after voting.

## Checkpoint 2  -  Results and submit

- [x] 4. Build the results page ranked by votes with live updates.
- [x] 5. Build the submit page (name, category, one image).
- [x] 6. Verify a submitted costume appears in the gallery.

## Checkpoint 3  -  Checks

- [x] 7. Reload test: votes and submitted costumes persist.
- [x] 8. Double-vote test: the second vote on one costume is refused.
- [x] 9. 375px check on all four pages.

## Follow-up fixes (applied after Checkpoint 3)

- [x] 10. Add `output: 'export'` to next.config.ts; confirm `out/` contains
       index.html, results.html, submit.html, vote.html. (exit 0)
- [x] 11. ASCII-only cleanup: replaced all em-dashes, box-drawing chars, ellipses,
       emojis, and check marks in 10 files per project rule; re-verified 7/7
       Vitest tests pass and `next build` exits 0.
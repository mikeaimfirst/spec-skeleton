# 375px Overflow Verification  -  packages/ui components

**Method:** Static code review of Tailwind class usage and layout patterns.  
**TypeScript:** `npx tsc --noEmit` passed with zero errors after changes.

---

## Button (`src/button.tsx`) [OK] PASS

| Check | Result |
|---|---|
| No fixed widths > 375px | [OK] No fixed widths at all; `inline-flex` sizes to content |
| No `overflow-x: visible` or missing constraints | [OK] No overflow-related classes needed; element is inline |
| Wrapping / overflow classes | [OK] No `whitespace-nowrap`; text wraps naturally |
| No dangerous absolute positioning | [OK] None |
| Touch target >= 44px | [OK] `min-h-11` (2.75rem = 44px) |

No changes needed.

---

## Card (`src/card.tsx`) [OK] PASS

| Check | Result |
|---|---|
| No fixed widths > 375px | [OK] `w-full` on root; no fixed widths |
| Overflow constraints on container | [OK] Root `article` has `overflow-hidden` |
| Image overflow | [OK] Image wrapper is `w-full aspect-video overflow-hidden`; `img` uses `w-full h-full object-cover` |
| No dangerous absolute positioning | [OK] None |
| Touch target >= 44px | [OK] N/A  -  card is not interactive; footer action is caller-supplied |

No changes needed.

---

## ProgressBar (`src/progress-bar.tsx`) [OK] PASS (after fix)

| Check | Result |
|---|---|
| No fixed widths > 375px | [OK] `w-full` on root and track |
| Bar fill | [OK] `width: N%` inside `overflow-hidden` track; always <= parent width |
| Label row overflow | [WARNING] **Fixed**  -  label row lacked `min-w-0 overflow-hidden`; label span lacked `truncate min-w-0` |
| No dangerous absolute positioning | [OK] None |
| Touch target >= 44px | [OK] N/A  -  display-only component |

**Fix applied:** Label row `<div>` gained `gap-2 min-w-0 overflow-hidden`; label `<span>` gained `truncate min-w-0`; count `<span>` gained `shrink-0`. Matches the pattern already used in VoteBar.

---

## VoteBar (`src/vote-bar.tsx`) [OK] PASS

| Check | Result |
|---|---|
| No fixed widths > 375px | [OK] `w-full` on root and track |
| Bar fill | [OK] `width: N%` inside `overflow-hidden` track |
| Label row overflow | [OK] Row has `min-w-0`; label span has `truncate`; count span has `shrink-0` |
| No dangerous absolute positioning | [OK] None |
| Touch target >= 44px | [OK] N/A  -  display-only component |

No changes needed.

---

## Summary

| Component | Status | Changes |
|---|---|---|
| Button | [OK] Pass | None |
| Card | [OK] Pass | None |
| ProgressBar | [OK] Pass | Fixed label-row overflow safety |
| VoteBar | [OK] Pass | None |

All four components are safe at 375px viewport width.

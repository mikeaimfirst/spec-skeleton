# Audit Log  -  SpecSkeleton

This log records build decisions, deviations from spec, and anything a
reviewer needs to know. It is **append-only**: entries are never edited or
deleted after they are written. Add new entries at the bottom of the table.

---

## Log

| Date       | Phase      | Decision / Change                                      | Reason                                                        | Files Affected                        |
|------------|------------|--------------------------------------------------------|---------------------------------------------------------------|---------------------------------------|
| 2026-12-02 | Setup      | Added `apps/template` as a blank Next.js starter       | Gives builders a copy-paste starting point with no boilerplate removed | `apps/template/`                      |
| YYYY-MM-DD | _phase_    | _Describe the decision or deviation from the spec_     | _Why it was made  -  link to relevant spec section if possible_ | _List changed files, or "none"_       |

---

## Field Definitions

| Field              | What to write                                                                 |
|--------------------|-------------------------------------------------------------------------------|
| **Date**           | ISO 8601 date: `YYYY-MM-DD`.                                                  |
| **Phase**          | One of: Setup, Spec, Build, Verification, Ship, or Post-ship.                 |
| **Decision/Change**| A short plain-language description of what changed or was decided.            |
| **Reason**         | Why  -  reference the spec section, the constraint, or the conversation that led here. |
| **Files Affected** | Comma-separated paths relative to the repo root, or "none" if no files changed. |

---

## Rules

- This log is append-only. Never edit or remove an existing row.
- Write an entry for every deviation from spec, every significant build decision, and every post-ship fix.
- If a decision reverses an earlier one, add a new row explaining the reversal  -  do not change the original row.
- Keep descriptions factual and brief. A reviewer reading this log should be able to reconstruct what happened without reading the full commit history.

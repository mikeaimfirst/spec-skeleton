# Tech  -  SpecSkeleton

Status: DRAFT  -  pending founder review (2026-12-02).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS.
- Deploy: Vercel, one public URL per app.
- State: browser localStorage only. No accounts, no database, no server storage.

## Rules

- Code, comments, and identifiers are English ASCII only.
- Mobile-first: no horizontal scrolling at 375px; touch targets at least 44px.
- No third-party copyrighted images or music. Use local placeholder art.
- Every deliverable can be verified: a SHA-256 hash manifest script lives in
  template/hash-manifest.mjs (Node, zero dependencies).
- Specs are the source of truth. If code and spec disagree, the spec wins and
  the mismatch is reported; never silently edit code around a spec.

## Kiro workflow

- Build only inside Kiro's own agents (IDE / CLI / Crew).
- Never paste code written by another agent (Claude Code, Codex, Grok, etc.)
  into this repository.
- Review requirements, design, and tasks in Kiro before writing code.
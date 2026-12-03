# Requirements  -  SpecSkeleton Template

Status: DRAFT  -  pending founder review (2026-12-02).

## User stories

- As a builder, I want a one-page spec template, so I can describe a small
  app before any code exists.
- As a builder, I want shared UI components (button, card, progress bar,
  vote bar), so the two demo apps look consistent without duplicate code.
- As a builder, I want a 5-step README, so I can start a third app from
  the template in minutes.
- As a reviewer, I want a SHA-256 hash manifest, so every deliverable can
  be verified file by file.

## Acceptance criteria

- WHEN the template spec is followed, THEN a new app can be started by
  copying apps/template and filling in one spec page.
- WHEN the README is read, THEN the 5 steps are complete and ordered.
- WHEN the hash script runs, THEN it lists every file with its SHA-256.
- WHEN .gitignore is read, THEN it contains no entry for .kiro.
- WHEN the repository is opened, THEN LICENSE (MIT) is present at the root.
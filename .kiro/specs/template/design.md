# Design  -  SpecSkeleton Template

Status: DRAFT  -  pending founder review (2026-12-02).

## Architecture

Monorepo with three independent apps under apps/ and shared components under
packages/ui. Each app is a standalone Next.js app that deploys to Vercel
on its own. No shared runtime state between apps.

## Components (packages/ui)

- Button: primary and secondary variants, minimum 44px touch target.
- Card: title, body, optional image, optional footer action.
- ProgressBar: value and max, with a text label.
- VoteBar: label, votes, and share of total, rendered as a bar.

## Data flow

- Static content ships with each app.
- User state (votes, checklist ticks) lives in browser localStorage only.
- No network calls except the app's own static assets.

## Testing strategy

- Happy-path check per app: load, interact, reload, state persists.
- 375px viewport check: no horizontal scrolling on any page.
- Hash manifest check: run the script and confirm every file is listed.
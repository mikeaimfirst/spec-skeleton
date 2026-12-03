# SpecSkeleton

A spec-driven starter template: write a one-page spec, then let Kiro build
the app skeleton. Ships with two working demo apps to show the workflow.

**Stack:** Next.js (App Router)  -  TypeScript  -  Tailwind CSS  -  Vercel  
**Storage:** `localStorage` only  -  no accounts, no database, no server.

## What's in this repo

```
apps/template       blank starter  -  copy this to begin
apps/pumpkin-poll   demo: Halloween costume-voting app
apps/haunt-list     demo: scavenger-hunt checklist
packages/ui/        shared components: Button, Card, ProgressBar, VoteBar
template/           5-step guide, phase-gate checklist, hash-manifest script
.kiro/specs/        machine-readable specs (requirements, design, tasks)
```

## Demo apps

**PumpkinPoll**  -  visitors vote for a Halloween costume; results update in
the browser and persist in `localStorage`.

**HauntList**  -  players check off scavenger-hunt items; progress survives
a page reload via `localStorage`.

Both apps are independent demos that show the spec-driven workflow, not
production products. SpecSkeleton, PumpkinPoll, and HauntList have 0 users
and $0 revenue.

## Quick start

1. Clone this repo.
2. Copy `apps/template` to `apps/your-app`.
3. Write your spec under `.kiro/specs/your-app/` (requirements, design, tasks).
4. Open the spec in Kiro and execute the tasks.
5. Deploy the app folder to Vercel.

Full instructions and the phase-gate checklist: [`template/README.md`](template/README.md)

## How Kiro was used

This repo was built spec-first inside Kiro. The workflow for every feature:
write spec -> review in Kiro -> execute tasks -> verify -> ship.

Kiro wrote `requirements.md`, `design.md`, and `tasks.md` for all three
features (`template`, `pumpkin-poll`, `haunt-list`) in `.kiro/specs/`, then
executed the numbered tasks to generate the app code, the shared component
library in `packages/ui/` (Button, Card, ProgressBar, VoteBar), and the
supporting documents in `template/`.

The `.kiro/` directory is committed and never gitignored. The specs are the
source of truth  -  if code and spec disagree, the spec wins.

## License

[MIT](LICENSE)

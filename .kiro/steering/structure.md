# Structure  -  SpecSkeleton

Status: DRAFT  -  pending founder review (2026-12-02).

## Repository layout

```text
spec-skeleton/
  .kiro/
    steering/         # product.md, tech.md, structure.md (always loaded)
    specs/            # one folder per feature: requirements.md, design.md, tasks.md
    hooks/            # v1 JSON hooks
  specs/              # human-readable specs (the draft this Kiro spec came from)
  apps/
    template/         # blank starter app
    pumpkin-poll/     # demo app A
    haunt-list/       # demo app B
  packages/ui/        # shared components: button, card, progress bar, vote bar
  template/           # README, phase-gate checklist, audit-log format, hash script
  README.md
  LICENSE             # MIT
  .gitignore          # must NEVER list .kiro
```

## Naming

- Folders and files: lowercase kebab-case.
- Apps are independent: each one runs and deploys on its own.
- The .kiro directory lives at the repository root, is committed, and is
  never added to .gitignore.
# Phase-Gate Checklist  -  SpecSkeleton

Use this checklist at the end of each build phase. All boxes in a checkpoint
must be checked before moving to the next one. Check a box only when you have
verified it, not when you believe it is probably true.

---

## Checkpoint 1  -  Repository & Setup

- [ ] Repository folder layout matches structure.md (apps/, packages/ui/, .kiro/, template/, specs/).
- [ ] `LICENSE` (MIT) is present at the repository root.
- [ ] `.gitignore` does not list `.kiro`; confirmed with `git check-ignore .kiro`.
- [ ] `.kiro/` is committed and visible in `git status`.
- [ ] All folder and file names are lowercase kebab-case.

---

## Checkpoint 2  -  Spec Written

- [ ] `requirements.md` is present in `.kiro/specs/<app-name>/` and contains user stories and acceptance criteria.
- [ ] `design.md` is present in `.kiro/specs/<app-name>/` and describes architecture, components, and data flow.
- [ ] `tasks.md` is present in `.kiro/specs/<app-name>/`, tasks are numbered, and checkpoints are labelled.
- [ ] All three spec files have been reviewed in Kiro before any code was written.
- [ ] No spec file is a placeholder  -  every section has real content.

---

## Checkpoint 3  -  Build Complete

- [ ] All tasks in `tasks.md` are checked off (`[x]`).
- [ ] App runs locally (`next dev`) without errors in the terminal.
- [ ] App loads in the browser and all pages are reachable.
- [ ] User state (votes, checklist ticks, etc.) survives a full page reload.
- [ ] No code was pasted from an agent other than Kiro.

---

## Checkpoint 4  -  Verification

- [ ] `node template/hash-manifest.mjs` runs without errors and lists every deliverable file.
- [ ] App viewport at 375px width shows no horizontal scrolling on any page.
- [ ] Every acceptance criterion in `requirements.md` has been tested and passes.
- [ ] Touch targets measure at least 44 x 44 px (checked in browser devtools).
- [ ] No third-party copyrighted images or music are included.

---

## Checkpoint 5  -  Ship

- [ ] App is deployed to Vercel and a public URL exists.
- [ ] Public URL loads correctly in an incognito window.
- [ ] Public URL is recorded in the project README.
- [ ] GitHub repository is public and contains the MIT LICENSE.
- [ ] `template/audit-log.md` is up to date with all decisions and deviations.

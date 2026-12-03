# SpecSkeleton  -  how to start a new app

SpecSkeleton is a spec-driven starter template for small Next.js apps.
The idea is simple: write a one-page spec first, then build, then verify,
then ship. The two demo apps (PumpkinPoll and HauntList) show the full
workflow end to end.

Follow these five steps to build your own app from the template.

---

## Step 1  -  Copy the template app

```
cp -r apps/template apps/your-app-name
```

Rename the folder to something that matches your app. Everything else  - 
Next.js config, Tailwind, TypeScript  -  is already wired up inside.

## Step 2  -  Write your one-page spec

Create a spec folder and fill in the three files:

```
.kiro/specs/your-app-name/
  requirements.md   <- who uses it and what they need
  design.md         <- pages, components, data model
  tasks.md          <- numbered build tasks with checkpoints
```

Use the demo app specs (`pumpkinpoll` and `hauntlist`) as examples.
Keep each file short. A spec that fits on one screen is a good spec.

## Step 3  -  Build following the spec

Open the spec in Kiro and let Kiro generate the code task by task.
Work through `tasks.md` in order. If the code and the spec disagree,
the spec wins  -  fix the spec or file a task to fix the code.

Rules to keep in mind while building:

- State lives in `localStorage` only. No server, no database.
- Mobile-first: no horizontal scroll at 375 px, touch targets >= 44 px.
- Code, comments, and identifiers are ASCII English.

## Step 4  -  Verify deliverables

Run the hash manifest from the repo root to record a SHA-256 hash of
every deliverable file:

```
node template/hash-manifest.mjs > MANIFEST.sha256
```

After any change, verify nothing unexpected was altered:

```
node template/hash-manifest.mjs --verify
```

The script exits 0 on a clean pass and prints `FAIL` with the
mismatched paths otherwise. Run it before every deploy.

Also work through the phase-gate checklist in `template/checklist.md`:
spec gate -> build gate -> check gate -> ship gate. Do not skip a gate.

## Step 5  -  Deploy to Vercel

Push your app folder to GitHub, then connect it to Vercel:

1. Go to [vercel.com/new](https://vercel.com/new) and import your repo.
2. Set the **Root Directory** to `apps/your-app-name`.
3. Leave the framework preset as **Next.js**.
4. Click **Deploy**.

Record the public URL in your project's `audit-log.md` once it is live.

---

## Reference

| File | Purpose |
|---|---|
| `template/checklist.md` | Four phase gates: spec, build, check, ship |
| `template/audit-log.md` | Date-stamped record of key decisions |
| `template/hash-manifest.mjs` | SHA-256 verification script (Node, no deps) |
| `specs/` | Human-readable spec drafts for the demo apps |
| `packages/ui/` | Shared components: button, card, progress bar, vote bar |

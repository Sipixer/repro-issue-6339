# Reproduction for TanStack Start issue #6339

Issue: https://github.com/TanStack/router/issues/6339

This project was created with:

```bash
pnpm create @tanstack/start@latest
```

This repository reproduces the HMR regression on the root route:
- editing `src/routes/index.tsx` (the file defining `createFileRoute("/")`) can trigger a hard reload instead of soft HMR
- full page reload is triggered
- scroll position is reset to top
- on a dark page, a visible white flash happens during the hard reload

## Branches (version matrix)

- `works-1.142.13` (working): TanStack packages pinned to `1.142.13`
- `not-working-1.143.2` (not working): TanStack packages pinned to `1.143.2`
- `main` (not working): TanStack packages pinned to `1.161.1`

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Repro Steps (broken branches)

1. Use branch `not-working-1.143.2` or `main`
2. Scroll far down in the page
3. Edit `src/routes/index.tsx` and save
4. Repeat save a few times

Actual: hard reload often happens, page goes back to top, and you can see a white flash.
Expected: HMR soft update, no full reload, scroll position preserved.

Control check:
- Edit `src/components/ExternalScrollableBlocks.tsx` and save.
- This external component update behaves like normal HMR (no hard reload).

## Validation Steps (working branch)

```bash
git switch works-1.142.13
pnpm install
pnpm dev
```

Repeat the same save steps.
Expected on this branch: HMR works and scroll position remains stable.

## Notes

- This repro focuses on the root route file itself (`createFileRoute("/")`).
- Editing code moved to an external imported component is usually not affected.

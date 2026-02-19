# Reproduction for TanStack Start issue #6339

This repository reproduces the HMR regression on the root route:
- editing `src/routes/index.tsx` (the file that defines `createFileRoute("/")`)
- frequently triggers a full page reload
- scroll position is reset to top

`main` is intentionally the broken version.

## Branches

- `main` (broken): TanStack packages pinned to `1.161.1`
- `works-1.142.13` (working): TanStack packages pinned to `1.142.13`

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Repro Steps (broken branch)

1. Stay on branch `main`
2. Scroll far down in the page
3. Edit `src/routes/index.tsx` (line containing `EDIT_ME`) and press `Ctrl+S`
4. Repeat save a few times

Actual on `main`: hard reload often happens, and the page goes back to top.
Expected: HMR soft update, no full reload, scroll position preserved.

## Validation Steps (working branch)

```bash
git switch works-1.142.13
npm install
npm run dev
```

Repeat the same save steps.
Expected on this branch: HMR works and scroll position remains stable.

## Notes

- This repro focuses on the root route file itself (`createFileRoute("/")`).
- Editing code moved to an external imported component is usually not affected.

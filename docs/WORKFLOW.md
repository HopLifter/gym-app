# GymLog: Build and Publish Workflow

Rules for working on GymLog and the Program Builder. Claude Code follows these every session.

## Project
- One git repo holds both projects: `C:\Projects\gym-app` (GitHub `HopLifter/gym-app`, branch `main`). Git history and the files in this repo are the source of truth.
- **GymLog** (phone app): offline-first workout tracker, plain HTML/CSS/JS. `index.html` (the whole app) and `sw.js` (offline cache) in the repo root. Live: https://hoplifter.github.io/gym-app/
- **Program Builder** (desktop site): `builder/index.html`, a separate page with its own `builder/PROJECT_SUMMARY.md` and `builder/CLAUDE.md`. Live: https://hoplifter.github.io/gym-app/builder/
- Shared documents exist once. In the repo: `ROADMAP.md`, `PROJECT_SUMMARY.md` (GymLog), `builder/PROJECT_SUMMARY.md`, this `docs/WORKFLOW.md`.
- **Every other project document lives in OneDrive, not in the repo:** `C:\Users\cjroy\OneDrive\Personal Projects\GymLog\docs\` (written "OneDrive docs/" in the summaries and the roadmap). Layout:
  - `GymLog/specs/` and `GymLog/mockups/`: feature specs and mock-ups for the phone app.
  - `Program Builder/specs/` and `Program Builder/mockups/`: the same for the builder.
  - `Program Import Format.md`: the format shared by both.
  - `reference/`: background material.
  - New specs, mock-ups (also a local copy of any mock-up published as an artifact) and other written documents for either project go here. Never add them to the repo. This folder is the one exception to "never work inside OneDrive"; it is not a snapshot.
- Read `PROJECT_SUMMARY.md` (and `builder/PROJECT_SUMMARY.md` for builder work) before changing anything. They record design decisions (custom modals instead of `alert()`/`confirm()`, custom dd/mm/yyyy date fields, etc.) that new work must follow.
- Keep the two projects in sync. A change to the import format updates `OneDrive docs/Program Import Format.md` and the builder's AI prompt together. A roadmap change is made once, in `ROADMAP.md`.
- The builder never reads or writes a `gymapp_` localStorage key; its keys start with `builder_`.

## Working on a change
1. Work in `C:\Projects\gym-app` only, never inside OneDrive (except the OneDrive docs folder for documents). Run `git pull` and `git status` first.
2. Make the change. Keep commits small and each about one thing.
3. Update `PROJECT_SUMMARY.md` (and `builder/PROJECT_SUMMARY.md` if the builder changed) to describe what changed and why.
4. Update `ROADMAP.md` so it matches reality: mark items implemented (with the version), add new items, keep the suggested order current.
5. Specs live in `OneDrive docs/GymLog/specs/` or `OneDrive docs/Program Builder/specs/`. Set a spec's status to "Implemented in vNN" when it ships.

## Version bump (whenever GymLog's `index.html` changes)
- Bump `CACHE_NAME` in `sw.js` (e.g. `gym-app-cache-v63` to `v64`).
- Bump `APP_VERSION` in `index.html` so it matches.
- Update the cache version in `PROJECT_SUMMARY.md`.
- Both must change together, or the phone keeps serving the old cached copy.
- Changes to `builder/` alone need no cache bump. The builder has no service worker.

## Builder revision (whenever anything in `builder/` changes)
- Increase `BUILDER_VERSION` in `builder/index.html` by one (e.g. `b1` to `b2`). It shows at the bottom of the builder, so the user can see which build is open.
- One increase per build the user tests, not per edit. Note the new revision in `builder/PROJECT_SUMMARY.md` and in the commit message.

## Build snapshots in OneDrive (archive)
After a build the user has approved, copy it to a dated folder under `C:\Users\cjroy\OneDrive\Personal Projects\GymLog\` as a read-only archive:
- Name: `YYYYMMDD`, or `YYYYMMDD_V2`, `_V3` for later builds the same day.
- Contents: `index.html`, `sw.js`, `manifest.json`, the `icon-*.png` files, `builder/`, `PROJECT_SUMMARY.md`, `ROADMAP.md`.
- Never edit a snapshot folder, and never work inside one. Older folders (up to `20261105`) stay as they are.
- This is a backup. If a snapshot and the repo disagree, the repo is right.
- Never copy `TestData\` or other personal data into the repo.

## Publishing to GitHub
Only publish when the user says they are happy and asks for it. A request to publish covers that one push only.

1. Confirm the version bump was done (if `index.html` changed), and that the summaries and `ROADMAP.md` are up to date.
2. `git pull`, then `git status` and `git diff --stat`. Show the user a short summary of what is changing.
3. Commit with a clear message that includes the new cache version when it changed.
4. Push to `main`. GitHub Pages redeploys automatically (a minute or two).
5. Report the result and the live links. Remind the user to reopen the app on the phone to pick up the new version.

## Cautions
- Both the repo and its Pages site are public. Never commit personal data (backups, real training files, `TestData`). `.gitignore` and a local pre-commit hook block the usual file names, but check what you stage.
- Never push without the user's explicit request for that push.
- Never force-push, and never rewrite history on `main`.
- Never put passwords or tokens into any file.
- Creating a GitHub repo is outward-facing: ask first.

## Closing a session (do this unasked)
Before saying a session is finished, after any publish or snapshot, check and fix these without waiting for the user to ask:
1. Each version touched this session has its status line in `PROJECT_SUMMARY.md` / `builder/PROJECT_SUMMARY.md`: tested or not, published (date), snapshot folder name. Write all of this **before** the publishing commit, so it goes out in that same push. No commit hashes: a commit cannot contain its own hash, and `git log` has them.
2. `ROADMAP.md`: items and suggested order match what shipped; tests the user still has to do are in section 5, "Open user tests".
3. Spec statuses in the OneDrive docs specs folders match (built, awaiting test, implemented).
4. `git status` is clean and `main` matches `origin/main`. There should be no doc-only changes left after a push; if there are, include them in the next commit instead of asking for a separate push.
5. Report the result of this checklist in the closing message, including anything still open.

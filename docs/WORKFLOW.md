# GymLog: Build and Publish Workflow

Rules for working on GymLog and the Program Builder. Claude Code follows these every session.

## Project
- **Folders (since 19 December 2026).** Every session starts in `C:\Projects\GymLog\`, which holds:
  - `gym-app\`: this git repo, public on GitHub.
  - `private\`: everything personal or not for the repo, never in git: `docs\` (below), `TestData\` (real baseline backup and the local test server), `Program Backups\` (real training programs), `Phone Backups\` (Back Up All Data files from the phone), `Archive\` (old exports and duplicates).
  - `.claude\launch.json`: the local test server (`gymlog-repo`).
- **OneDrive is backup only.** Never work in `C:\Users\cjroy\OneDrive\Personal Projects\GymLog\`. It holds `Snapshots\` (read-only build archive, see below) and `Private Backup\`, made by `tools\backup.ps1` (see "Closing a session"): a mirror of `private\`, plus `_Workspace\` with the files that are in neither git nor `private\` (the workspace `CLAUDE.md`, `.claude\`, the repo's local pre-commit hook and Claude's memory notes; its `README.md` says where each one goes back on a new PC). The pre-move originals were deleted on 19 December 2026.
- One git repo holds both projects: `C:\Projects\GymLog\gym-app` (GitHub `HopLifter/gym-app`, branch `main`). Git history and the files in this repo are the source of truth.
- **GymLog** (phone app): offline-first workout tracker, plain HTML/CSS/JS. `index.html` (the whole app) and `sw.js` (offline cache) in the repo root. Live: https://hoplifter.github.io/gym-app/
- **Program Builder** (desktop site): `builder/index.html`, a separate page with its own `builder/PROJECT_SUMMARY.md` and `builder/CLAUDE.md`. Live: https://hoplifter.github.io/gym-app/builder/
- Shared documents exist once. In the repo: `ROADMAP.md`, `PROJECT_SUMMARY.md` (GymLog as it is now), `CHANGELOG.md` (GymLog's build-by-build history, newest first), `builder/PROJECT_SUMMARY.md`, this `docs/WORKFLOW.md`.
- **Every other project document lives outside the repo:** `C:\Projects\GymLog\private\docs\` (written "private docs/" in the summaries and the roadmap; older notes, `CHANGELOG.md` and code comments say "OneDrive docs/", which means the same folder). Layout:
  - `GymLog/specs/` and `GymLog/mockups/`: feature specs and mock-ups for the phone app.
  - `GymLog/GymLog Test Cases.md`: every automated self-test case (Roadmap 1.12), with steps and expected results.
  - `Program Builder/specs/` and `Program Builder/mockups/`: the same for the builder.
  - `Program Builder/Program Builder Test Cases.md`: every case of the builder's self-test.
  - `Program Import Format.md`: the format shared by both.
  - `reference/`: background material.
  - New specs, mock-ups (also a local copy of any mock-up published as an artifact) and other written documents for either project go here. Never add them to the repo.
- Read `PROJECT_SUMMARY.md` (and `builder/PROJECT_SUMMARY.md` for builder work) before changing anything. They record design decisions (custom modals instead of `alert()`/`confirm()`, custom dd/mm/yyyy date fields, etc.) that new work must follow. Before changing a GymLog feature, also read its section(s) in `CHANGELOG.md` (the summary's feature index names them). Don't read the whole changelog.
- Keep the two projects in sync. A change to the import format updates `private docs/Program Import Format.md` and the builder's Export for GymLog together. A roadmap change is made once, in `ROADMAP.md`.
- The builder never reads or writes a `gymapp_` localStorage key; its keys start with `builder_`.

## Working on a change
1. Work in `C:\Projects\GymLog\gym-app` for code and `C:\Projects\GymLog\private\` for documents, never inside OneDrive. Run `git pull` and `git status` first.
2. Make the change. Keep commits small and each about one thing.
3. GymLog: add a section at the top of `CHANGELOG.md` for the build (what changed, why, how it was tested, status line), and update `PROJECT_SUMMARY.md` where the current state changed (feature index, data model, design rules, limitations). Builder: update `builder/PROJECT_SUMMARY.md`.
4. Update `ROADMAP.md` so it matches reality: mark items implemented (with the version), add new items, keep the suggested order current.
5. Specs live in `private docs/GymLog/specs/` or `private docs/Program Builder/specs/`. Set a spec's status to "Implemented in vNN" when it ships.
6. Test cases (GymLog, from 18 December 2026): every new spec or fix has a "Test cases" section that names the existing cases in `private docs/GymLog/GymLog Test Cases.md` it changes (by ID) and the new cases it needs (steps, expected results). The build updates that document and `selftest.html` together. A bug the user reports gets a case that would have caught it.
7. Self-test (GymLog, from v87): before every build report, start the `gymlog-repo` server (`C:\Projects\GymLog\.claude\launch.json`, port 8126) and open `http://localhost:8126/selftest.html?auto` in the browser pane. Every line must be green (grey "skipped" is allowed only for REAL on a server without the baseline); fix and run again otherwise. Start the server with the browser pane's own start command (`preview_start`, name `gymlog-repo`), not from a shell: the pane cannot load `sw.js` from a server that it did not start, and GRD-02 is then red. If port 8126 is taken by a server of an earlier session, stop that server first. Never hand over a build with a red line. The build report and the `CHANGELOG.md` "how tested" text give the total line (for example `Self-test: 52 / 52 passed`). When a build changes something where iPhone Safari may differ (layout, scrolling, focus mode), the build report also asks the user for a phone run: open `https://hoplifter.github.io/gym-app/selftest.html` in Safari (never inside the GymLog app), tap Run all, report the total line.
8. Program Builder (from 24 December 2026): steps 6 and 7 apply to the builder too, with its own files. Test cases: `private docs/Program Builder/Program Builder Test Cases.md` and `builder/selftest/cases.js`, updated together. Self-test: `http://localhost:8126/builder/selftest.html?auto` on the same server (about 20 seconds), before every build report; the total line goes into the report and `builder/PROJECT_SUMMARY.md`. While working on a feature, `?only=PHA,SUP` runs only those groups. Never turn a red line green by changing the expected result, unless the spec changed the behaviour. A change to GymLog's import, backup or `ref` fields also runs the builder's self-test (group XGL uses both apps).

## Version bump (whenever GymLog's `index.html` changes)
- Bump `CACHE_NAME` in `sw.js` (e.g. `gym-app-cache-v63` to `v64`).
- Bump `APP_VERSION` in `index.html` so it matches.
- Update the cache version in `PROJECT_SUMMARY.md` ("Live setup").
- Both must change together, or the phone keeps serving the old cached copy.
- Changes to `builder/` alone need no cache bump. The builder has no service worker.

## Builder revision (whenever anything in `builder/` changes)
- Increase `BUILDER_VERSION` in `builder/index.html` by one (e.g. `b1` to `b2`). It shows at the bottom of the builder, so the user can see which build is open.
- A change to only the self-test (`builder/selftest.html`, `builder/selftest/`) needs no increase.
- One increase per build the user tests, not per edit. Note the new revision in `builder/PROJECT_SUMMARY.md` and in the commit message.

## Build snapshots in OneDrive (archive)
Every publish gets one snapshot in `C:\Users\cjroy\OneDrive\Personal Projects\GymLog\Snapshots\`, a read-only local copy of what goes public. Builds that are not published get none (git has them).
- Make it with `powershell -ExecutionPolicy Bypass -File tools\snapshot.ps1`. It names the folder `YYYY-MM-DD vNN bN` (date, `APP_VERSION`, `BUILDER_VERSION`), copies `index.html`, `sw.js`, `manifest.json`, `selftest.html`, the `icon-*.png` files, `builder/`, `selftest/`, `PROJECT_SUMMARY.md`, `CHANGELOG.md` and `ROADMAP.md`, refuses to overwrite an existing folder, and stops if `CACHE_NAME` and `APP_VERSION` differ.
- `-Preview` prints the folder name without copying. Use it to write the snapshot name into the notes before the snapshot.
- Never edit a snapshot folder, and never work inside one. `Snapshots\README.md` maps the old `YYYYMMDD_Vn` names (used in notes before 13 December 2026) to the current folder names.
- This is a backup. If a snapshot and the repo disagree, the repo is right.
- Never copy `private\TestData\` or other personal data into the repo.

## Publishing to GitHub
Only publish when the user says they are happy and asks for it. A request to publish covers that one push only.

1. Confirm the version bump was done (if `index.html` changed), that the self-test passed on the final code (GymLog's for `index.html`, the builder's for `builder/`), and that `CHANGELOG.md`, the summaries and `ROADMAP.md` are up to date, including the status line with the snapshot name from `tools\snapshot.ps1 -Preview`.
2. `git pull`, then `git status` and `git diff --stat`. Show the user a short summary of what is changing.
3. Run `tools\snapshot.ps1` (see above).
4. Commit with a clear message that includes the new cache version when it changed.
5. Push to `main`. GitHub Pages redeploys automatically (a minute or two).
6. Report the result and the live links. Remind the user to reopen the app on the phone to pick up the new version.

## Cautions
- Both the repo and its Pages site are public. Never commit personal data (backups, real training files, `TestData`). `.gitignore` and a local pre-commit hook block the usual file names, but check what you stage.
- Never push without the user's explicit request for that push.
- Never force-push, and never rewrite history on `main`.
- Never put passwords or tokens into any file.
- Creating a GitHub repo is outward-facing: ask first.

## Closing a session (do this unasked)
Before saying a session is finished, after any publish or snapshot, check and fix these without waiting for the user to ask:
1. Each version touched this session has its status line in `CHANGELOG.md` / `builder/PROJECT_SUMMARY.md`: tested or not, published (date), snapshot folder name. Write all of this **before** the publishing commit, so it goes out in that same push. No commit hashes: a commit cannot contain its own hash, and `git log` has them.
2. `ROADMAP.md`: items and suggested order match what shipped; tests the user still has to do are in section 5, "Open user tests".
3. Spec statuses in the private docs specs folders match (built, awaiting test, implemented).
4. `git status` is clean and `main` matches `origin/main`. There should be no doc-only changes left after a push; if there are, include them in the next commit instead of asking for a separate push.
5. Back up `private\` and the workspace files to OneDrive: `powershell -ExecutionPolicy Bypass -File tools\backup.ps1`. Do it at the end of every session, also one with no publish. It ends with a line saying how many files it copied and a "Workspace:" line; a yellow "Not found" line means a workspace file is missing.
6. Report the result of this checklist in the closing message, including anything still open.

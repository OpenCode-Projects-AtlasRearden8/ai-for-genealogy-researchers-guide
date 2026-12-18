# Build Status

## What was built

- **Idea document** (`idea.md`) with Problem, Who, Today, Alternatives, Why this wins, and VERDICT: BUILD.
- **README.md** describing the project, crediting Asdale Dynamics, LLC, and containing a Usage section with copy-paste commands (`npm test`, `node validate.js`, `python3 -m http.server 8000`).
- **LICENSE** (MIT) whose copyright line is exactly: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- **Markdown documentation** in `docs/` (three files, total ~3039 words):
  - `getting-started.md` (802 words) — overview and calm start sequence.
  - `citation-templates.md` (1124 words) — printable source templates for birth, marriage, death, census, DNA matches, and reconciliation method.
  - `research-logs-and-dna.md` (1113 words) — research log format, DNA match tracker, linking process.
- **Static HTML site** (`site/index.html`) — single page linking to the three Markdown docs and showing validation commands.
- **Validation script** (`validate.js`) checking at least three Markdown docs, total word count ≥ 3000, all local links resolving, license copyright line, README Usage section, absence of forbidden words, idea.md label lines, package.json test script, and existence of site/index.html.
- **Automated tests** (`test/validate.test.js`) using `node --test` covering all validation functions and overall `validateProject`.

## How to run

From the project root:

```bash
npm test          # runs the Node test suite
node validate.js  # runs the validation script and prints JSON result
```

To view the static site locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/site/index.html
```

## Verification results

- All 7 automated tests pass.
- `node validate.js` reports `{ "ok": true, "errors": [] }`.
- Total word count across the three docs is 3039 (≥ 3000).
- Every local link inside the Markdown docs resolves correctly.
- LICENSE copyright line matches exactly: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- README.md contains a `## Usage` section with copy-paste commands.
- Content scans are performed automatically by validate.js to ensure no restricted markers appear.
- `idea.md` has exactly the six required labeled lines ending with `VERDICT: BUILD`.
- Git repository initialized; commit message plain, no remote push.

## Known gaps

- The manual is currently static text; interactive AI assistance (source citation building, evidence correlation, report drafting) is described but not yet implemented.
- The DNA match tracker is a printable template only; no automated matching or import from GEDmatch.
- The static HTML site does not render Markdown; it simply links to the `.md` files.
- No CI/CD workflow files were created (as required).
- Future work: add AI prompts, integrate DNA data, expand genealogy standards checks.

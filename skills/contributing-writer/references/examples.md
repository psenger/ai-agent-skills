# CONTRIBUTING.md Examples — bad vs good

Side-by-side patterns to keep `CONTRIBUTING.md` concrete, repo-accurate, and
usable by both humans and AI agents.

---

## Raising issues and feature lifecycle

### Bad

> Please open an issue before submitting a PR. We will review it and let you
> know what we think.

Why it is bad: leaves both humans and agents guessing what goes in the issue,
whether CODEOWNERS need to approve before coding starts, and how bugs differ
from features.

### Good

> Open a feature request using [`.github/ISSUE_TEMPLATE/feature.yml`](./.github/ISSUE_TEMPLATE/feature.yml)
> with problem statement, proposed behavior, and acceptance criteria. Wait for
> feedback from the relevant owner in [`.github/CODEOWNERS`](./.github/CODEOWNERS)
> before implementing. For bugs, use `bug.yml` and include a minimal repro; open
> a failing test on your branch before applying the fix. Do not report security
> issues publicly — follow [SECURITY.md](./SECURITY.md).

Why it works: names the exact templates, separates features from bugs, defines
the CODEOWNERS gate, and handles security disclosures cleanly.

---

## Branching strategy matched to GitHub settings

### Bad

> Use GitFlow with `develop`, `release/*`, and `hotfix/*` branches. Open PRs
> against `develop`.

Why it is bad: generic boilerplate that often contradicts the repo's real
default branch (`main`), rulesets, and merge method.

### Good

> Default branch is `main` (verified via GitHub ruleset `protect-main`). Direct
> pushes are blocked. Create short-lived branches from `main` using `feat/`,
> `fix/`, `docs/`, or `chore/`. PRs require 1 approving review from `CODEOWNERS`
> and green `ci / test` + `ci / lint` checks. Only **squash merge** is enabled,
> and head branches delete automatically on merge.
>
> Cut a branch from an up-to-date `main`:
>
> ```bash
> git checkout main
> git pull origin main
> git checkout -b feat/42-add-rate-limiter
> ```

Why it works: reflects actual GitHub repository configuration and shows the
exact branch-cutting commands, so neither a human nor an agent opens a PR
against a nonexistent branch or assumes rebase merges are allowed.

---

## Agentic SDLC

### Bad

> Feel free to use AI tools responsibly.

Why it is bad: gives an agent zero operational guidance on what files to read,
what workflow to follow, or where human approval is required.

### Good

> AI coding agents must read [`AGENTS.md`](./AGENTS.md) before making changes.
> Agents may inspect code, draft specs in `docs/specs/`, implement approved
> issues using TDD, run local gates, and open **draft** PRs. Agents must pause
> for human/CODEOWNERS approval before changing public APIs, modifying CI/release
> workflows, merging PRs, or triggering production deploys.

Why it works: specifies the entry-point file, draws a crisp line between
autonomous work and human-gated actions.

---

## Specs and artifacts

### Bad

> Put docs and specs somewhere in the repo and clean up temporary files before
> committing.

Why it is bad: creates inconsistent folders and lets scratch artifacts leak into
git history.

### Good

> - Feature specs live in `docs/specs/YYYY-MM-DD-<slug>.md` (committed, moved
>   through `draft → approved → implemented`).
> - Architecture decisions live in `docs/adr/NNNN-<slug>.md` (committed).
> - Coverage reports, build outputs (`dist/`), and agent scratch files
>   (`.workspace/`) are gitignored and never committed.

Why it works: exact paths, naming patterns, lifecycle states, and commit rules.

---

## Testing, quality gates, and Definition of Done

### Bad

> Make sure your code is well tested and passes CI before merging.

Why it is bad: vague and uncheckable.

### Good

> We use TDD for domain logic (unit tests in `tests/unit/`) and BDD feature
> specs for user-facing workflows (`tests/features/*.feature` via Behave).
>
> Run locally before opening a PR:
>
> ```bash
> npm run lint
> npm run typecheck
> npm test
> ```
>
> Definition of Done:
>
> - [ ] Failing test written first (or bug reproduced with a regression test)
> - [ ] `lint`, `typecheck`, `test`, and `build` pass locally and in CI
> - [ ] Spec and user docs updated for behavior changes
> - [ ] Required `CODEOWNERS` approval obtained

Why it works: names the testing styles, provides exact copy-pasteable commands,
and ends with a checkable Definition of Done.

---

## Deployment, artifact storage, and distribution

### Bad

> CI/CD handles deployment automatically.

Why it is bad: fails to explain versioning, where artifacts land, or how
consumers get them.

### Good

> Releases are cut when a tag matching `v*.*.*` is pushed to `main`. The
> `.github/workflows/release.yml` workflow builds the package, publishes the
> npm tarball to the GitHub Package Registry (`npm.pkg.github.com`), pushes the
> container image to `ghcr.io/<org>/<repo>:<tag>`, and creates a GitHub Release
> with notes from `CHANGELOG.md`. Production deploys to Cloud Run only after a
> manual approval gate in the `production` GitHub Environment.

Why it works: answers versioning, build/release workflow, storage registries,
distribution channel, and deployment approval gate in one short paragraph.

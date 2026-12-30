# Contributing to ai-agent-skills

This guide is the operational contract for both **human developers** and **AI
coding agents** contributing to `ai-agent-skills` — from raising an issue to
shipping a release.

- Project overview: [README.md](./README.md)
- Community expectations: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- Security disclosures: [SECURITY.md](./SECURITY.md)
- Release history: [CHANGELOG.md](./CHANGELOG.md)
- License: [LICENSE](./LICENSE)

## Raising issues and logging bugs

Use the YAML issue forms in [`.github/ISSUE_TEMPLATE/`](./.github/ISSUE_TEMPLATE/):

| Type | Template | Label |
|---|---|---|
| Bug report | [bug_report.yml](./.github/ISSUE_TEMPLATE/bug_report.yml) | `bug` |
| New skill / feature | [feature_request.yml](./.github/ISSUE_TEMPLATE/feature_request.yml) | `enhancement` |
| Documentation issue | [documentation.yml](./.github/ISSUE_TEMPLATE/documentation.yml) | `documentation` |

For **bugs**, include the skill name and version/commit SHA, exact prompt used,
expected vs actual behavior, and model/tool used. For **features**, include a
user story, testable acceptance criteria, and out-of-scope boundaries.

Never report security vulnerabilities in a public issue — follow
[SECURITY.md](./SECURITY.md).

## Feature and bug workflow

```mermaid
flowchart LR
  A["Open issue (feature / bug / docs)"] --> B["Triage & feedback"]
  B --> C["Cut branch from main"]
  C --> D["Edit skill / docs + evals"]
  D --> E["Verify JSON, links & evals"]
  E --> F["Open PR referencing issue"]
  F --> G["Review & merge to main"]
  G --> H["Cut release tag & draft Release"]
```

- **New skill / feature**: Open a `feature_request.yml` issue, confirm scope and
  feedback, cut a `feature/<N>-<slug>` branch, implement + add functional evals,
  update `CHANGELOG.md` (`[Unreleased]`), `README.md`, and
  `.claude-plugin/marketplace.json`, then open a PR linking `Closes #<N>`.
- **Bug fix**: Open (or use) a `bug_report.yml` issue, cut a `fix/<N>-<slug>`
  branch, fix the affected layer (`SKILL.md`, `references/`, or frontmatter),
  re-run evals, update `CHANGELOG.md` (`[Unreleased]`), and open a PR linking
  `Fixes #<N>`.
- **Docs change**: Open a `documentation.yml` issue, cut a `docs/<N>-<slug>`
  branch, update docs, verify relative links, and open a PR linking
  `Closes #<N>`.

> **CODEOWNERS note:** This repository does not currently have a
> `.github/CODEOWNERS` file. Review is enforced by the repository's GitHub
> ruleset (`default-branch-protection`).

## Branching strategy and cutting branches

This repository uses **GitHub Flow**: a single long-lived branch (`main`) with
short-lived topic branches (`feature/`, `fix/`, `docs/`, `chore/`) cut from
`main`, merged back via pull request, and automatically deleted on merge. There
is no `develop` branch, GitFlow workflow, environment/deployment branch
(`staging`/`prod`), or long-lived release branch.

These settings match the live GitHub ruleset **`default-branch-protection`**
(ID `13899029`) and repository settings on `psenger/ai-agent-skills`:

| Setting | Value |
|---|---|
| Default branch | `main` |
| Direct pushes / force-pushes / deletion | Blocked by ruleset |
| Allowed merge methods | `merge`, `squash`, `rebase` |
| Delete head branch on merge | `true` (automatic) |
| Required approving reviews | `1` |
| Dismiss stale reviews on push | `true` |
| Require extra approval for unattributed changes | `true` |
| Required status checks / CI | None configured (no `.github/workflows/`) |

### How to cut a branch

Always branch from an up-to-date `main`:

```bash
git checkout main
git pull origin main
git checkout -b feature/<issue-number>-<short-slug>
```

Or use the project-local `/start` skill inside Claude Code to classify the
request, draft the issue, and cut the branch automatically.

### Branch naming and commits

| Prefix | Use for | Example |
|---|---|---|
| `feature/` | New skills or capabilities | `feature/55-add-contributing-writer-skill` |
| `fix/` | Bug fixes | `fix/43-vault-scribe-redact-transcript` |
| `docs/` | Documentation updates | `docs/57-sync-contributing-md` |
| `chore/` | Maintenance / releases | `chore/30-remove-agent-os-assist` |

Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`) with optional
scope, e.g. `feat(contributing-writer): add contributing-writer skill`.

## Getting started with development

### Prerequisites

- Git and authenticated GitHub CLI (`gh auth status` / `gh auth login`)
- Python 3 (`python3 --version`) for JSON validation and eval scripts
- Optional: Claude Code (picks up project-local skills in `.claude/skills/`)

### Local setup

```bash
git clone git@github.com:psenger/ai-agent-skills.git
cd ai-agent-skills
gh auth status
python3 --version
```

### Opening a pull request

1. Ensure changes are focused on a single issue and local checks pass.
2. Push your branch (`git push -u origin <branch>`).
3. Open a PR (draft first if work is still in progress) using
   [`.github/pull_request_template.md`](./.github/pull_request_template.md) and
   reference the issue (`Closes #<N>` / `Fixes #<N>`).

## Agentic SDLC

This repository includes three project-local workflow skills under
[`.claude/skills/`](./.claude/skills/) designed for explicit slash invocation:

- `/start` — classify an issue, draft it using `.github/ISSUE_TEMPLATE/*.yml`,
  and cut the branch from `main`.
- `/conventions` — check repository conventions and structure.
- `/release` — wrap up PR admin updates (`CHANGELOG.md`, `README.md`,
  `marketplace.json`) and prepare release tags/drafts.

**Boundaries for AI coding agents:**

- **Autonomous:** inspect repo files, draft issues/PR descriptions, edit scoped
  skill/doc files, validate JSON and links, run evals, open draft PRs.
- **Human-gated:** approving/merging PRs, modifying GitHub rulesets or repo
  settings, deleting branches/history, cutting or publishing releases, and
  changing public scope.
- **Manual-only skills:** skills with `user-invocable: true` (such as
  `export-vault-note` and `contributing-writer`) run only when explicitly
  invoked by a user.

## Specs and artifacts

| Artifact type | Location | Naming convention | Committed? |
|---|---|---|---|
| PRDs / feature specs | `docs/` | `YYYY-MM-DD-PRD-issue-<N>-<slug>.md` | Yes |
| Skill guides & references | `skills/<name>/references/` | `kebab-case.md` or topic name | Yes |
| Functional eval cases | `skills/<name>/.workspace/evals/evals.json` | Fixed filename | Yes |
| Trigger eval queries | `skills/<name>/.workspace/evals/trigger-evals.json` | Fixed filename (auto-triggered skills only) | Yes |
| Eval run outputs | `skills/<name>/.workspace/iteration-N/` | Generated per run | Excluded from packaging via `.skillignore` |
| Packaged `.skill` archives | Build output from `create-a-skill` | `<skill-name>.skill` | No (gitignored) |

Spec lifecycle: **draft** (during issue/planning) → **approved** (aligned on
issue/PR) → **implemented** (updated to match merged behavior) → **superseded**
(marked clearly rather than deleted).

## Documentation layout and naming conventions

| Path | Purpose | Naming rule |
|---|---|---|
| `README.md` | Repo overview and skills catalog table | Fixed root filename |
| `CONTRIBUTING.md` | Contributor and AI agent SDLC contract | Fixed root filename |
| `CHANGELOG.md` | Keep a Changelog release history | Fixed root filename |
| `SECURITY.md` | Private vulnerability disclosure policy | Fixed root filename |
| `CODE_OF_CONDUCT.md` | Community standards and enforcement | Fixed root filename |
| `docs/` | Extracted deep guides and PRDs/specs | `kebab-case.md` or `YYYY-MM-DD-<TYPE>-<slug>.md` |

Keep each topic in a single source of truth. When a section in
`CONTRIBUTING.md` grows beyond a concise summary (~40–60 lines), extract it to
`docs/<topic>.md` and leave a short summary plus a relative link here.

## Testing, quality gates, and Definition of Done

This repository uses **eval-driven verification** (no automated CI workflows
exist under `.github/workflows/` yet). Full authoring rules, checklists, and
run commands live in
[docs/skill-authoring-and-evals.md](./docs/skill-authoring-and-evals.md).

### Quality gates (run locally before opening a PR)

| Gate | Command / check | Enforced in CI? |
|---|---|---|
| JSON validity | `python3 -m json.tool .claude-plugin/marketplace.json > /dev/null` | No |
| Eval JSON validity | `python3 -m json.tool skills/<name>/.workspace/evals/evals.json > /dev/null` | No |
| Bundled script tests | `node --test skills/vault-scribe/scripts/*.test.mjs` | No |
| Relative links | Confirm every local Markdown link points to an existing file | No |
| Functional evals | Run via `/create-a-skill` against `skills/<name>/.workspace/evals/evals.json` | No |
| Trigger evals | **Auto-triggered skills only:** ≥ 95% (19/20) via `scripts.run_loop` | No |

### Definition of Done (DoD)

- [ ] Issue exists (using `.github/ISSUE_TEMPLATE/*.yml`) and matches scope
- [ ] Branch cut from `main` following the naming convention
- [ ] Changes are surgical and scoped strictly to the linked issue (no unrelated edits or drive-by refactors)
- [ ] **All** tests and local quality gates pass (JSON, links, evals, and unit tests for bundled `scripts/`), not only newly added tests
- [ ] New skill registered in `README.md`, `.claude-plugin/marketplace.json`,
      and `CHANGELOG.md` (`## [Unreleased]`)
- [ ] Manual-only skills declare `user-invocable: true` (exempt from
      `trigger-evals.json` / 95% trigger target)
- [ ] Documentation (`skills/<name>/README.md`, root `README.md`, specs, and `CHANGELOG.md`) is updated and maintained where behavior, scripts, or conventions changed
- [ ] No secrets, PII, or stray scratch files committed
- [ ] PR receives 1 approving review per `default-branch-protection` ruleset

## Deployment, artifact storage, and distribution

- **Catalog & plugin metadata:** Distributed directly from `main` via
  [`.claude-plugin/plugin.json`](./.claude-plugin/plugin.json) and
  [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json).
- **Packaged `.skill` files:** Built on demand using `create-a-skill`'s
  packaging script; `.skillignore` excludes `.workspace/` from packages.
- **Versioning & releases:** Follows Semantic Versioning (`feat` → minor,
  `fix` → patch) and Keep a Changelog in [CHANGELOG.md](./CHANGELOG.md).
  Releases are tagged `vX.Y.Z` and published manually as GitHub Releases.
- **Known gap:** The `/release` skill currently pushes release commits directly
  to `main`, which conflicts with the `default-branch-protection` ruleset.
  This is tracked in [#25](https://github.com/psenger/ai-agent-skills/issues/25).
  Until fixed, release commits must go through a PR to `main`.

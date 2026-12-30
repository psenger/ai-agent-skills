---
name: contributing-writer
description: >
  Generate, update/sync, and grade CONTRIBUTING.md files that onboard both human
  developers and AI coding agents — covering the full SDLC (including how to cut
  branches aligned with GitHub settings), CODEOWNERS review flows, agentic SDLC
  practices, specs and artifacts handling, progressive disclosure to docs/*.md,
  TDD/BDD testing gates and Definition of Done (DoD), and deployment or artifact
  distribution. Use only when the user explicitly invokes /contributing-writer.
user-invocable: true
allowed-tools: Read, Grep, Glob, Bash, Write, Edit
---

# Contributing Writer

Produce a `CONTRIBUTING.md` that serves as the single operational contract for
both **human developers** and **AI coding agents** — covering every step from
raising an issue to shipping a deployed artifact, grounded in the repository's
actual files and GitHub configuration.

A weak `CONTRIBUTING.md` is generic boilerplate copied from another repo. Every
command, branch rule, doc path, gate, and deployment target in your output must
trace back to either inspected repo evidence or an explicit answer from the user.

## Modes

Choose the mode based on whether `CONTRIBUTING.md` already exists:

- **Create mode**: No `CONTRIBUTING.md` exists. Run Intake, draft
  `CONTRIBUTING.md` (extracting oversized stanzas to `docs/<topic>.md`), and
  grade the final file.
- **Update / Sync mode**: `CONTRIBUTING.md` already exists. Read it first,
  preserve accurate repo-specific content, diff it against live repo files and
  GitHub settings to surface drift, propose targeted edits (showing a summary or
  diff before overwriting), and grade the final file.

## Workflow

Follow these steps in order. Do not skip intake — documenting guessed branch
rules, fake test gates, or invented deployment pipelines breaks trust for both
humans and agents.

### 1. Intake — inspect the repository and GitHub config

Gather three kinds of evidence before writing anything: **local repo files**,
**GitHub settings (via `gh` CLI when available)**, and **questions for what
cannot be detected**.

**Auto-detect from local files.** Look for:

- **Existing contributor & governance docs**: `CONTRIBUTING.md`, `README.md`,
  `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`, `LICENSE`
- **GitHub config**: `.github/ISSUE_TEMPLATE/*`, `.github/PULL_REQUEST_TEMPLATE*`,
  `.github/CODEOWNERS`, `.github/workflows/*`, `.github/dependabot.yml`,
  `.github/release.yml`, `.github/labeler.yml`
- **Git history & branch signals**: default branch, recent branch names, commit
  message style (e.g. Conventional Commits), tags/release pattern
- **Tooling & scripts**: `package.json`, `pyproject.toml`, `Cargo.toml`,
  `go.mod`, `Makefile`, `Justfile`, `Taskfile.yml`, test configs (Jest, Vitest,
  Pytest, Cucumber/Behave/Playwright), linters/formatters, pre-commit hooks
  (`.husky/`, `.pre-commit-config.yaml`)
- **Agentic SDLC signals**: `AGENTS.md`, `CLAUDE.md`, `.claude/`, `.agents/`,
  `.agent-os/`, `.cursorrules`, `skills/`, MCP configs, AI review workflows
- **Specs, artifacts & docs layout**: `docs/`, `specs/`, `rfcs/`, `adr/`,
  `plans/`, `.gitignore` (what artifacts are committed vs ignored)
- **Deployment & distribution**: `Dockerfile`, `docker-compose.yml`,
  `helm/`, `terraform/`, `infra/`, release configs (`.releaserc*`, `.changeset/`,
  `goreleaser.yml`), registry metadata (`publishConfig`, PyPI classifiers,
  GitHub Releases workflows)

**Verify GitHub repo settings with `gh` CLI (optional, read-only).** If `gh` is
installed and authenticated for the repository's remote, run read-only checks to
match actual GitHub rules rather than assuming:

```bash
gh repo view --json defaultBranchRef,deleteBranchOnMerge,mergeCommitAllowed,squashMergeAllowed,rebaseMergeAllowed
gh api repos/:owner/:repo/rulesets
gh api repos/:owner/:repo/branches/<default-branch>/protection
```

Use what you find to align the **Branching strategy**, **Review / CODEOWNERS**,
and **Quality gates / required checks** sections with reality. If `gh` is
unavailable, unauthenticated, or returns 403/404, do not fabricate protection
rules — note which settings could not be verified and ask the user.

**Ask the user once for what cannot be detected.** Batch only the gaps you
could not answer from files or `gh`:

- Feature/bug intake expectations (e.g., must a CODEOWNER approve an issue
  before implementation starts?)
- Agentic SDLC rules (how agents should plan, execute, hand off, or escalate to
  a human)
- Spec and artifact lifecycle (where drafts live, what gets committed vs kept
  ephemeral)
- Testing approach & DoD bar (TDD vs BDD vs hybrid, coverage targets, manual
  checks)
- Deployment/distribution details hidden outside the repo (private registries,
  release cadence, manual approvals, rollback process)

Skip any question already answered by the repo or the user's prompt.

### 2. Structure — cover all 10 sections

Build the guide from these sections. Include every section that applies; if a
section genuinely does not exist in the repo yet (for example, no agentic SDLC or
no CD pipeline), say so plainly in 1–2 lines instead of inventing one.

1. **Before you start / Quick orientation** — brief welcome, links to
   `README.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `AGENTS.md` (if present).
   State clearly that the guide applies to both human contributors and AI agents.
2. **Raising issues and logging bugs** — links to `.github/ISSUE_TEMPLATE/*`
   (or instructions if none exist), required details for bugs (repro steps,
   expected vs actual, environment/version, logs), required details for feature
   requests (problem statement, proposed behavior, acceptance criteria), and a
   pointer to `SECURITY.md` for vulnerabilities (never public issues).
3. **Feature and bug workflow** — the end-to-end process from intake to merge:
   - *New feature*: raise issue → triage & CODEOWNERS feedback/approval →
     create branch → implement with specs/tests → open PR → review → merge.
   - *Bug fix*: log bug → reproduce (failing test first when applicable) →
     branch → fix → verify → open PR → merge.
   - Include a compact Mermaid flowchart when it clarifies handoffs between
     contributor, AI agent, and CODEOWNERS.
4. **Branching strategy, cutting branches, and commit conventions** — explicitly
   **name the branching model** (e.g., *GitHub Flow*, *Trunk-Based Development*,
   *GitFlow*, *GitLab Flow / environment (deployment) branches*, or *release
   branches*), state the default/long-lived branches, **exact steps/commands for
   how to cut a branch** (base branch, sync command, naming prefix + issue
   number, plus release/hotfix/deployment or worktree workflow if used), PR
   merge strategy (`squash` / `merge` / `rebase`), delete-on-merge, commit
   message format, and branch protection rulesets — **matching the actual GitHub
   configuration**. Call out any drift between existing docs and live GitHub
   settings.
5. **Getting started with development** — prerequisites with exact versions,
   clone/install/setup commands, how to pick up an issue, local verification
   commands, and opening a PR (linking the issue, e.g. `Closes #<n>`).
6. **Agentic SDLC** — document how AI agents participate in the repository:
   rules/instruction files (`AGENTS.md`, `CLAUDE.md`, `.agent-os/`, skills),
   lifecycle phases (plan → implement → verify → review), what agents may do
   autonomously, and what requires human or CODEOWNERS sign-off.
7. **Specs and artifacts** — where specs, RFCs, ADRs, plans, prototypes,
   handoffs, and generated/eval artifacts live; lifecycle states (draft →
   approved → implemented → archived); and what is committed vs gitignored.
8. **Documentation layout and naming conventions** — concise directory map of
   where docs live, naming rules (e.g. `kebab-case.md`, `YYYY-MM-DD-*.md`,
   `0001-*.md`), and single-source-of-truth boundaries (do not duplicate
   `README.md`, `CHANGELOG.md`, or `AGENTS.md`).
9. **Testing, quality gates, and Definition of Done (DoD)** — testing style
   (TDD, BDD, unit, integration, E2E, contract), exact commands to run each
   suite, local and CI quality gates (lint, format, typecheck, coverage,
   security scans, required status checks), and a checkable DoD checklist.
10. **Deployment, artifact storage, and distribution** — versioning and release
    process (tags, Conventional Commits, Changesets, semantic-release, manual
    dispatch), environments/pipelines, where built artifacts are stored (npm,
    PyPI, GHCR, Docker Hub, S3, GitHub Releases), and how users consume them.

> Note: Keep section headings clear and scannable in sentence case. For a
> fillable skeleton, read [references/template.md](references/template.md). For
> good-vs-bad patterns, read [references/examples.md](references/examples.md).

### 3. Write — clear for humans, progressive for agents

- **Keep `CONTRIBUTING.md` scannable via progressive disclosure.** If any stanza
  grows too large (roughly >40–60 lines of deep runbook, command matrix, or
  spec), extract that detail into `docs/<topic>.md` and leave a concise summary
  plus a relative link in `CONTRIBUTING.md`.
- **Keep `AGENTS.md` and `CONTRIBUTING.md` distinct.** Link to `AGENTS.md`,
  `CLAUDE.md`, `SECURITY.md`, or `CODE_OF_CONDUCT.md` rather than duplicating
  their contents.

- **Ground every claim in evidence.** Verify every command against the repo's
  manifests/scripts, every file path against the tree, and every branch rule
  against GitHub config or user input.
- **Flag unverified items explicitly.** If a rule (like branch protection) could
  not be checked because `gh` was unavailable, mark it for confirmation rather
  than guessing.
- **Use checkable language.** Prefer concrete commands, tables, exact paths, and
  checkboxes over vague advice ("write good tests", "follow best practices").
- **Prefer relative links** for in-repo files (e.g., `[CODEOWNERS](./.github/CODEOWNERS)`).
- **Avoid duplicating other docs.** Link to `README.md`, `SECURITY.md`,
  `AGENTS.md`, or `docs/` for deep reference instead of copying them inline.
- **Keep shell examples copy-paste safe** — omit leading `$` prompts.
- **Use sentence case in headings** and active, direct voice.
- **Keep source lines readable** (~80–100 chars where practical) for clean diffs.

### 4. Output, verify, and grade

Write the file to `CONTRIBUTING.md` at the repository root (or the path the user
requested), along with any extracted `docs/<topic>.md` files. In **Update /
Sync mode**, preserve accurate repo-specific content and show a summary or diff
before overwriting.

Before finishing:

- [ ] No template placeholders (`{...}`, `TODO`, `TBD`) remain unless
      explicitly marked for user confirmation.
- [ ] Every relative link points to an existing file in the repo (including any
      newly extracted `docs/*.md` files).
- [ ] Every shell command matches a real script, target, or tool in the repo.
- [ ] Branching rules, **how to cut a branch**, merge strategy, and required
      checks match the GitHub settings you observed (or are flagged unverified).
- [ ] All 10 sections are addressed clearly (or explicitly noted as not
      applicable / not yet configured).
- [ ] Any drift discovered between existing docs and GitHub/CI config is
      reported in your final message to the user.

**Mandatory grading step:** Read [references/rubric.md](references/rubric.md)
and score the final `CONTRIBUTING.md` out of 16. Include the grading table, any
drift/unverified items, and concrete follow-ups in your final response (do not
embed the grading report inside `CONTRIBUTING.md`).

## Reference files

- `references/template.md` — fillable `CONTRIBUTING.md` skeleton covering every
  section for human and AI contributors. Read when starting a fresh draft or
  checking section structure.
- `references/examples.md` — side-by-side bad vs good examples for branching
  strategy, CODEOWNERS feature flow, agentic SDLC, specs/artifacts, testing &
  DoD, and deployment/distribution. Read when a section feels generic or vague.
- `references/rubric.md` — 16-point grading rubric used to evaluate the final
  `CONTRIBUTING.md` after every create or update/sync run.

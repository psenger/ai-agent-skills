# CONTRIBUTING.md Template

A fillable skeleton for both human developers and AI coding agents. Remove or
simplify subsections that genuinely do not apply to the repository, and replace
every `{placeholder}` with verified repository details.

---

```markdown
# Contributing to {Project Name}

Thank you for contributing. This guide defines the workflow for both **human
developers** and **AI coding agents** — from raising an issue to shipping a
deployed artifact.

- Project overview: [README.md](./README.md)
- Community expectations: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- Security disclosures: [SECURITY.md](./SECURITY.md)
- AI agent instructions: [AGENTS.md](./AGENTS.md)

## Raising issues and logging bugs

Use the repository's issue templates in [`.github/ISSUE_TEMPLATE/`](./.github/ISSUE_TEMPLATE/)
whenever available. Never post security vulnerabilities in a public issue —
follow [SECURITY.md](./SECURITY.md).

### Logging a bug

Include enough detail for a developer or agent to reproduce the failure:

- Clear summary and affected version/commit
- Minimal reproduction steps
- Expected behavior vs actual behavior
- Environment details (OS, runtime version, configuration)
- Relevant logs, stack traces, or screenshots

### Requesting a new feature

Open a feature request issue before writing implementation code. Include:

- Problem statement (who is affected and why it matters)
- Proposed solution or behavior
- Non-goals / out-of-scope boundaries
- Acceptance criteria (how we know it is done)

## Feature and bug workflow

```mermaid
flowchart LR
  A["Open issue (feature or bug)"] --> B["Triage & CODEOWNERS feedback"]
  B --> C["Create branch from {default-branch}"]
  C --> D["Spec / failing test + implementation"]
  D --> E["Local gates pass"]
  E --> F["Open PR referencing issue"]
  F --> G["CI checks & CODEOWNERS review"]
  G --> H["Merge & deploy / release"]
```

### New feature lifecycle

1. Raise a feature request issue describing the problem and acceptance criteria.
2. Wait for triage and feedback from [`CODEOWNERS`](./.github/CODEOWNERS) before
   starting large changes. Capture any agreed design decisions in the issue or
   a spec file (see [Specs and artifacts](#specs-and-artifacts)).
3. Create a branch following the [Branching strategy](#branching-strategy).
4. Implement the change with tests and documentation updates.
5. Open a pull request linking the issue (`Closes #<number>`) and complete the
   PR checklist.
6. Address review feedback, pass all required checks, and wait for approval.

### Bug fix lifecycle

1. Confirm a bug issue exists (or open one with reproduction steps).
2. Reproduce the bug — preferably with a failing test first.
3. Branch from `{default-branch}`, apply the minimal fix, and verify the test
   now passes without regressions.
4. Open a pull request linking the issue (`Fixes #<number>`).

## Branching strategy

**Model:** {GitHub Flow / Trunk-Based Development / GitFlow / GitLab Flow
(environment/deployment branches) / Release branches — state in 1–2 sentences
which long-lived branches exist and which do not.}

These rules match the repository's GitHub settings
(default branch: `{default-branch}`).

| Setting | Value |
|---|---|
| Default branch | `{default-branch}` |
| Allowed merge method(s) | `{squash / merge / rebase}` |
| Delete branch on merge | `{yes / no}` |
| Required approving reviews | `{count / CODEOWNERS required}` |
| Required status checks | `{check names}` |
| Direct pushes to default | `{blocked / restricted}` |

### How to cut a branch

Always branch from an up-to-date `{default-branch}`:

```bash
git checkout {default-branch}
git pull origin {default-branch}
git checkout -b feat/{issue-number}-{short-slug}
```

{Note release/hotfix branches, git worktrees, or automated branch helpers if
the repository uses them.}

### Branch naming

| Prefix | Use for | Example |
|---|---|---|
| `feat/` | New features | `feat/add-rate-limiter` |
| `fix/` | Bug fixes | `fix/handle-empty-payload` |
| `docs/` | Documentation only | `docs/update-contributing` |
| `chore/` | Tooling, deps, maintenance | `chore/bump-node-22` |

### Commit conventions

{Specify commit format, e.g. Conventional Commits (`feat(scope): summary`), or
reference `.husky/` / commitlint config if enforced.}

## Getting started with development

### Prerequisites

- {Runtime/tool + exact version constraint}
- {Package manager / CLI dependency}

### Local setup

```bash
git clone {repo-url}
cd {repo-dir}
{install command}
{initial verify / test command}
```

### Working on an issue

1. Pick an approved issue (or comment to claim it).
2. Sync your local `{default-branch}` and create a topic branch:

```bash
git checkout {default-branch}
git pull origin {default-branch}
git checkout -b feat/{issue-number}-{short-slug}
```

3. Make focused, reviewable changes tied to the issue.
4. Run the local quality gates listed in
   [Testing, quality gates, and Definition of Done](#testing-quality-gates-and-definition-of-done).
5. Push your branch and open a pull request using the repository's PR template.

## Agentic SDLC

{If the repository uses no agentic SDLC, state that clearly here. Otherwise
document the workflow below.}

- **Instruction files**: {e.g. `AGENTS.md`, `CLAUDE.md`, `.agent-os/`, `skills/`}
- **Workflow phases**: {e.g. Issue → Spec/Plan → Implement → Verify → PR}
- **Autonomous actions**: {What AI agents may do without pausing — e.g. read
  code, draft specs, write tests, open draft PRs}
- **Human / CODEOWNERS gates**: {What requires explicit human approval — e.g.
  scope changes, architectural decisions, breaking API changes, merging,
  production deploys}

## Specs and artifacts

| Artifact type | Location | Naming convention | Committed? |
|---|---|---|---|
| Specs / feature designs | `{path}` | `{convention}` | `{Yes / No}` |
| Architecture decisions (ADR) | `{path}` | `{convention}` | `{Yes / No}` |
| RFCs / proposals | `{path}` | `{convention}` | `{Yes / No}` |
| Agent plans / handoffs | `{path}` | `{convention}` | `{Yes / No}` |
| Generated / build / test output | `{path}` | `{convention}` | `{No (gitignored)}` |

### Lifecycle

1. **Draft**: created during issue exploration or planning.
2. **Approved**: reviewed and agreed by relevant `CODEOWNERS`.
3. **Implemented**: updated to reflect what actually shipped.
4. **Archived / superseded**: marked clearly rather than silently deleted when
   replaced by newer decisions.

## Documentation layout and naming conventions

| Path | Purpose | Naming rule |
|---|---|---|
| `README.md` | Project overview, install, quickstart | Fixed root filename |
| `CONTRIBUTING.md` | Contributor and AI agent workflow | Fixed root filename |
| `CHANGELOG.md` | Release history | Fixed root filename |
| `{docs/}` | {User/developer docs} | `{e.g. kebab-case.md}` |
| `{docs/adr/}` | {Decision records} | `{e.g. 0001-decision-title.md}` |

Keep each topic in a single source of truth — link across docs instead of
duplicating content. If a section in `CONTRIBUTING.md` grows beyond a concise
summary (~40–60 lines of deep runbook, command matrix, or spec), move that
detail to `docs/{topic}.md` and leave a short summary plus a relative link here.

## Testing, quality gates, and Definition of Done

### Testing approach

- **Style**: {TDD / BDD / hybrid — explain briefly when each applies}
- **Unit tests**: `{location}` — run with `{command}`
- **Integration tests**: `{location}` — run with `{command}`
- **E2E / acceptance tests**: `{location}` — run with `{command}`

### Quality gates

| Gate | Local command | Enforced in CI? |
|---|---|---|
| Format | `{command}` | `{workflow name / job}` |
| Lint | `{command}` | `{workflow name / job}` |
| Typecheck | `{command}` | `{workflow name / job}` |
| Tests | `{command}` | `{workflow name / job}` |
| Build | `{command}` | `{workflow name / job}` |
| Security / audit | `{command}` | `{workflow name / job}` |

### Definition of Done (DoD)

Before requesting review or merging:

- [ ] Linked issue has clear acceptance criteria and CODEOWNERS alignment (for features)
- [ ] Changes are surgical and scoped strictly to the linked issue (no unrelated edits or drive-by refactors)
- [ ] Tests cover the change (failing test reproduced first for bugs), and **all** test suites pass — not only newly added tests
- [ ] All local and CI quality gates pass
- [ ] Documentation, per-module/per-skill `README.md` files, specs, and changelog are updated and maintained where behavior, scripts, or interfaces changed
- [ ] No unintended files, secrets, or unignored scratch artifacts included
- [ ] Required approvals from `CODEOWNERS` obtained

## Deployment, artifact storage, and distribution

### Versioning and release process

{Explain how versions are bumped and releases are triggered — e.g. Git tag
`v*`, Changesets, semantic-release, manual workflow dispatch.}

### Environments and pipelines

| Environment | Trigger | Workflow / config | Approval required? |
|---|---|---|---|
| Staging / preview | `{trigger}` | `{workflow}` | `{yes / no}` |
| Production | `{trigger}` | `{workflow}` | `{yes / no}` |

### Artifact storage and distribution

| Artifact | Built by | Stored in | Distributed via |
|---|---|---|---|
| `{Package / image / binary}` | `{workflow}` | `{registry / bucket / GitHub Releases}` | `{install/pull channel}` |
```

# CONTRIBUTING.md Grading Rubric

Run this rubric after creating or updating `CONTRIBUTING.md`. Score **every**
criterion from observed evidence in the file and repository — never from intent.

A passing guide lets **any human developer or AI coding agent** read
`CONTRIBUTING.md` and immediately know:
1. the entire SDLC (including how to cut branches),
2. the Definition of Done (DoD), and
3. how specs and artifacts are created, stored, and distributed.

## Scoring scale

| Score | Meaning |
|---|---|
| **0 — Missing** | Absent, contradicted by the repo, or pure generic boilerplate |
| **1 — Partial** | Present, but vague, incomplete, missing exact commands/paths, or unverified |
| **2 — Pass** | Concrete, accurate, repo-grounded, and unambiguous for both humans and AI agents |

## Criteria (16 points total)

### 1. SDLC & workflow completeness (0–2)
- **2**: Covers end-to-end flow: raising an issue/bug (with template links +
  `SECURITY.md` pointer), feature flow through `CODEOWNERS` feedback/approval,
  bug-fix flow, PR submission, review, merge, and release/deploy.
- **1**: Covers PR submission and issues, but skips `CODEOWNERS` gate, bug vs
  feature distinction, or post-merge lifecycle.
- **0**: Generic "fork and open a PR" text only.

### 2. Branching strategy & cutting branches (0–2)
- **2**: Explicitly **names the branching model** (GitHub Flow, Trunk-Based
  Development, GitFlow, environment/deployment branches, or release branches)
  and its long-lived branches; names the real default branch; gives **exact
  commands for how to cut a branch** (base branch, sync command, naming pattern
  with issue number, plus release/hotfix/deployment/worktree rules if used);
  states commit convention, merge method (`squash` / `merge` / `rebase`), and
  delete-on-merge — matching live GitHub settings (or explicitly flagged
  unverified if `gh` was unavailable).
- **1**: Mentions branch names or merge style, but omits the branching model
  name, how to cut a branch, or parity with GitHub rulesets/protection.
- **0**: Missing or contradicts the GitHub repository settings (e.g., documents
  `develop` when default branch is `main`).

### 3. Developer onboarding & commands (0–2)
- **2**: Lists exact prerequisites/versions, copy-pasteable clone/install/verify
  commands that match repo manifests/scripts, and how to pick up an issue.
- **1**: Lists some commands, but misses versions, setup steps, or uses
  unverified/placeholder commands.
- **0**: No runnable setup instructions.

### 4. Agentic SDLC clarity (0–2)
- **2**: Clearly states whether an agentic SDLC is used; if yes, links
  authoritative files (`AGENTS.md`, `CLAUDE.md`, `.claude/`, `.agent-os/`,
  skills) without duplicating them, maps workflow phases, and separates
  autonomous actions from human/`CODEOWNERS`-gated actions.
- **1**: Mentions AI tools vaguely without naming entry-point files or approval
  boundaries.
- **0**: Ignores AI contributors completely (no statement either way).

### 5. Specs & artifacts lifecycle (0–2)
- **2**: Specifies where specs, RFCs, ADRs, plans, handoffs, and generated/eval
  artifacts live, naming conventions, lifecycle states (`draft → approved →
  implemented → archived`), and what is committed vs gitignored.
- **1**: Mentions specs or docs folders, but lacks naming, lifecycle, or
  committed-vs-gitignored rules.
- **0**: No guidance on specs or artifacts.

### 6. Documentation layout & progressive disclosure (0–2)
- **2**: Maps where docs live and file naming rules; keeps `CONTRIBUTING.md`
  scannable by extracting oversized stanzas (> ~40–60 lines of deep detail)
  into `docs/<topic>.md` with concise summaries and relative links; avoids
  duplicating `README.md`, `AGENTS.md`, `CHANGELOG.md`, or `SECURITY.md`.
- **1**: Has some links, but leaves overly long walls of text inline or
  duplicates content from other root docs.
- **0**: Monolithic dump with no doc map or progressive disclosure.

### 7. Testing, quality gates & Definition of Done (0–2)
- **2**: Names the testing approach actually used (TDD, BDD, unit, integration,
  E2E, contract), exact local commands for every suite (including bundled helper
  scripts), CI gates/required checks, and a checkable DoD checklist that
  explicitly requires: **all** tests passing, documentation/READMEs updated and
  maintained, and changes kept surgical and scoped strictly to the linked issue.
- **1**: Lists test commands, but omits testing style, CI gate parity, or any of
  the core DoD requirements (all tests passing, docs maintained, surgical scope).
- **0**: Vague advice like "make sure tests pass".

### 8. Deployment, artifact storage & distribution (0–2)
- **2**: Explains versioning/release trigger, deployment pipelines/environments
  (and manual approvals if any), where built artifacts are stored (registry,
  bucket, GitHub Releases), and how consumers receive them — or explicitly
  states none exists yet.
- **1**: Mentions CI/CD or releases, but omits where artifacts are stored or how
  they are distributed.
- **0**: Missing entirely.

## Pass thresholds

| Total Score | Grade | Action |
|---|---|---|
| **14–16** (no `0`s) | **Pass (Ready)** | Ship as-is; list any unverified GitHub settings if `gh` was unavailable |
| **10–13** (or any `0`) | **Needs revision** | Report every gap with a concrete fix; revise before finalizing |
| **0–9** | **Fail** | Do not overwrite an existing `CONTRIBUTING.md`; gather missing repo info first |

## Output format

Include a compact grading table at the end of your response (not inside
`CONTRIBUTING.md` itself):

```markdown
### CONTRIBUTING.md Grade: {score}/16 — {Pass | Needs revision | Fail}

| # | Criterion | Score | Evidence / Gap |
|---|---|---|---|
| 1 | SDLC & workflow completeness | 2/2 | ... |
| 2 | Branching strategy & cutting branches | 2/2 | ... |
| 3 | Developer onboarding & commands | 2/2 | ... |
| 4 | Agentic SDLC clarity | 2/2 | ... |
| 5 | Specs & artifacts lifecycle | 2/2 | ... |
| 6 | Docs layout & progressive disclosure | 2/2 | ... |
| 7 | Testing, gates & DoD | 2/2 | ... |
| 8 | Deployment, storage & distribution | 2/2 | ... |

**Drift / unverified items:** ...
**Recommended follow-ups:** ...
```

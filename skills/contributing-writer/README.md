# contributing-writer

Generates, updates/syncs, and grades `CONTRIBUTING.md` files for both **human developers** and **AI coding agents** — grounded in the repository's actual files and GitHub configuration rather than generic boilerplate.

## Invocation

This skill is **manual-only** (`user-invocable: true`) — invoke it explicitly:

```text
/contributing-writer
```

## Modes

- **Create mode** — when no `CONTRIBUTING.md` exists: runs intake, drafts `CONTRIBUTING.md` (extracting oversized stanzas to `docs/<topic>.md`), and grades the result.
- **Update / Sync mode** — when `CONTRIBUTING.md` already exists: reads it, diffs against live repo files and GitHub settings to surface drift, proposes targeted edits before overwriting, and grades the final file.

## What it covers

- Full SDLC from raising an issue to shipping a deployed artifact
- Branching strategy and exact branch-cutting commands aligned with GitHub rulesets (via optional read-only `gh` CLI checks)
- `CODEOWNERS` and review flows
- Agentic SDLC boundaries (autonomous vs human-gated actions, manual-only skills)
- Specs and artifacts lifecycle
- Progressive disclosure into `docs/*.md`
- Testing gates, quality checks, and checkable Definition of Done (DoD)
- Deployment, packaging, and artifact distribution
- 16-point grading rubric ([`references/rubric.md`](references/rubric.md))

## Prerequisites

- Optional: authenticated `gh` CLI for read-only inspection of live GitHub rulesets and repository settings.

## Directory layout

```text
contributing-writer/
├── SKILL.md                          Modes, workflow, and guardrails
└── references/
    ├── template.md                   Fillable CONTRIBUTING.md structure
    ├── rubric.md                     16-point grading rubric
    └── examples.md                   Good-vs-bad section examples
```

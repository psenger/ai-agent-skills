# git-commit-pr-message

Generates Conventional Commits messages, pull request titles and descriptions, and Keep a Changelog v1.1.0 entries — with sensitive content scanning, GitHub/Jira ticket linking, and prompt-injection guardrails for fetched external content.

## Invocation

This skill has `disable-model-invocation: true`, so invoke it explicitly:

```text
/git-commit-pr-message [commit | pr | changelog | release]
```

**Examples:**

```text
/git-commit-pr-message commit
/git-commit-pr-message pr
/git-commit-pr-message changelog
/git-commit-pr-message release
```

## What it does

1. **Scans for sensitive content** — mandatory gate for API keys, tokens, passwords, and private keys before committing.
2. **Links tickets** — supports GitHub closing keywords (`close/closes/closed`, `fix/fixes/fixed`, `resolve/resolves/resolved`) and Jira ticket keys (`PROJ-1234`).
3. **Drafts Conventional Commits** — enforces type, optional scope, imperative subject, body, and footer.
4. **Updates `CHANGELOG.md`** — follows Keep a Changelog v1.1.0 (`Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`) with comparison links.
5. **Creates PRs & releases** — via `gh` CLI or GitHub MCP, always confirming with the user before committing, pushing, or opening a PR.
6. **Treats external content as untrusted data** — isolates fetched issue/PR bodies with boundary markers to guard against prompt injection.

## Prerequisites

- **git** (`Bash(git *)`)
- Optional: authenticated **gh CLI** (`Bash(gh *)`) for PR creation and issue lookups.

## Directory layout

```text
git-commit-pr-message/
├── SKILL.md                          Workflow, guardrails, and formatting rules
└── references/
    └── examples.md                   Commit, PR, changelog, ticket, and scan examples
```

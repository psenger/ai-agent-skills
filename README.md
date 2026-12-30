<div align="center">

# ai-agent-skills

**Reusable playbooks that teach AI coding agents to do specialized work consistently.**

[![License](https://img.shields.io/github/license/psenger/ai-agent-skills?style=flat-square)](./LICENSE)
[![Issues](https://img.shields.io/github/issues/psenger/ai-agent-skills?style=flat-square)](https://github.com/psenger/ai-agent-skills/issues)
[![Stars](https://img.shields.io/github/stars/psenger/ai-agent-skills?style=flat-square)](https://github.com/psenger/ai-agent-skills/stargazers)

[Skills](#skills) • [Install](#install) • [Use](#use) • [Contribute](#contribute) • [License](#license)

</div>

---

Stop re-explaining your best workflows in every chat. **ai-agent-skills** is a curated library of self-contained skills built on the [Agent Skills Open Standard](https://agentskills.io/specification) — ready for Claude Code, Codex, Cursor, Antigravity, and any compatible agent.

Pick a skill, drop it into your setup, and let your agent follow a proven process every time.

## Skills

Click any skill name to open its dedicated README with full features, examples, prerequisites, and file layout.

| Skill | Invoke | What it does |
|---|---|---|
| **[agent-os-profile-critique](skills/agent-os-profile-critique/README.md)** | `/agent-os-profile-critique` | Audits Agent OS v3 profiles and standards with severity-tagged findings and confidence attribution |
| **[agentic-skeleton-dir-structure](skills/agentic-skeleton-dir-structure/README.md)** | `/agentic-skeleton-dir-structure` | Interactively scaffolds Agent-OS v3 / Spec-Driven Development project layouts |
| **[arch-lens](skills/arch-lens/README.md)** | `/arch-lens` | Deep-module architectural review that spawns parallel interface designers and writes an RFC action file |
| **[contributing-writer](skills/contributing-writer/README.md)** | `/contributing-writer` | Generates, updates, and grades `CONTRIBUTING.md` files for humans and AI agents *(manual-only)* |
| **[create-a-skill](skills/create-a-skill/README.md)** | `/create-a-skill` | Builds, evaluates, optimizes, and packages new agent skills end to end |
| **[design-critique](skills/design-critique/README.md)** | `/design-critique` | Relentless design interview using pre-mortem, red teaming, and ATAM techniques |
| **[export-vault-note](skills/export-vault-note/README.md)** | `/export-vault-note` | Bundles an Obsidian note and its linked images into a portable zip or tar.gz archive *(manual-only)* |
| **[git-commit-pr-message](skills/git-commit-pr-message/README.md)** | `/git-commit-pr-message` | Generates Conventional Commits, PRs, and changelogs with secret scanning *(manual-only)* |
| **[handoff](skills/handoff/README.md)** | `/handoff` | Saves or resumes a structured JSON snapshot of session state without lossy compaction |
| **[readme-writer](skills/readme-writer/README.md)** | `/readme-writer` | Generates polished, repo-grounded `README.md` files that convert readers quickly |
| **[review-api-design](skills/review-api-design/README.md)** | `/review-api-design` | Reviews REST API designs pre-implementation against 10 security, resilience, and design checklists |
| **[vault-scribe](skills/vault-scribe/README.md)** | `/vault-scribe` | Turns notes and transcripts into GFM-compatible Obsidian Markdown with secret redaction and auto-tidying |

## Install

### Via `npx` (Claude Code, Codex, Cursor)

```bash
# Install all skills
npx skills add psenger/ai-agent-skills

# Install one skill
npx skills add psenger/ai-agent-skills --skill vault-scribe

# List available skills
npx skills list psenger/ai-agent-skills
```

### Via Claude Code marketplace

```bash
claude plugin marketplace add psenger/ai-agent-skills
claude plugin install vault-scribe@psenger-skills-marketplace
```

### Manual copy

```bash
# Global (all projects)
cp -r skills/vault-scribe ~/.claude/skills/vault-scribe

# Project-local (overrides global)
cp -r skills/vault-scribe .claude/skills/vault-scribe
```

## Use

Most skills auto-trigger when your request matches their domain — or invoke any skill explicitly with `/<skill-name>`.

```text
/arch-lens src/payments
/design-critique
/vault-scribe meeting
/handoff auth-refactor.json
```

Skills marked *(manual-only)* only run when you invoke them directly by slash command. See each skill's README above for its full options and examples.

## Contribute

Have a workflow your team repeats every week? Turn it into a skill and share it — PRs are welcome.

1. Read [CONTRIBUTING.md](./CONTRIBUTING.md) for branching, PR, and Definition of Done rules.
2. Check [docs/skill-authoring-and-evals.md](./docs/skill-authoring-and-evals.md) for skill layout, frontmatter, and eval requirements.
3. Give your skill its own `skills/<name>/README.md`, register it in [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json), add one row to the table above, and note it in [CHANGELOG.md](./CHANGELOG.md).

Found a bug or have an idea? Open an issue using the templates in [`.github/ISSUE_TEMPLATE/`](./.github/ISSUE_TEMPLATE/).

## License

MIT — see [LICENSE](./LICENSE). Copyright (c) 2026 Philip A Senger.

*(Note: `create-a-skill` and `review-api-design` include material under Apache-2.0 and CC-BY-4.0 respectively; see each skill's folder for attribution.)*

---

<div align="center">

**Define the playbook once. Let your agent run it every time.**

[Report a Bug](https://github.com/psenger/ai-agent-skills/issues/new?template=bug_report.yml) • [Request a Skill](https://github.com/psenger/ai-agent-skills/issues/new?template=feature_request.yml) • [Contributing](./CONTRIBUTING.md)

</div>

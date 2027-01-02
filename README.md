<div align="center">

<img src="./assets/hero.svg" alt="ai-agent-skills — Give your AI coding agent a playbook, not another blank prompt." width="100%">

<br/>

[![License: MIT](https://img.shields.io/github/license/psenger/ai-agent-skills?style=flat-square)](./LICENSE)
[![Agent Skills Standard](https://img.shields.io/badge/standard-agentskills.io-0f766e?style=flat-square)](https://agentskills.io/specification)
[![Skills](https://img.shields.io/badge/skills-13-2563eb?style=flat-square)](#skills)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-16a34a?style=flat-square)](./CONTRIBUTING.md)

[Quick Start](#quick-start) • [Skills](#skills) • [Why Skills?](#why-skills) • [Contribute](#contribute)

</div>

---

Every time you start a new chat, your AI forgets how you like to review an API, structure a repo, write a commit, or tidy a transcript.

**ai-agent-skills** fixes that. Thirteen drop-in, battle-tested playbooks that plug straight into **Claude Code, Codex, Cursor, Antigravity**, and any tool following the [Agent Skills Open Standard](https://agentskills.io/specification) — loaded only when you need them, so you get consistent results without bloating your context window.

## Quick start

Install the whole library in one command:

```bash
npx skills add psenger/ai-agent-skills
```

Then run a skill right inside your agent:

```text
/arch-lens src/payments        # Find shallow modules & draft RFCs
/design-critique               # Stress-test a plan before you build it
/review-api-design             # Vet endpoints against 10 REST checklists
/vault-scribe meeting          # Turn a raw transcript into a clean, redacted note
```

<details>
<summary><strong>Other install options</strong> (single skill, Claude Code marketplace, manual copy)</summary>

```bash
# Install just one skill
npx skills add psenger/ai-agent-skills --skill arch-lens

# Browse everything available
npx skills list psenger/ai-agent-skills

# Claude Code marketplace
claude plugin marketplace add psenger/ai-agent-skills
claude plugin install arch-lens@psenger-skills-marketplace

# Manual copy (global or project-local)
cp -r skills/arch-lens ~/.claude/skills/arch-lens
cp -r skills/arch-lens .claude/skills/arch-lens
```

</details>

## Why skills?

| Without skills | With `ai-agent-skills` |
|---|---|
| Re-pasting the same instructions every session | Define the process once, invoke it with `/skill-name` |
| Generic advice ("looks good, consider edge cases") | Structured checklists, rubrics, and cited findings |
| Bloated system prompts burning tokens on every turn | Progressive disclosure — loaded only when relevant |
| Manual cleanup of transcripts, PRs, and docs | Deterministic workflows with built-in scripts and guardrails |

## Skills

Click any skill for its full guide, examples, prerequisites, and file layout.

### Architecture & design

| Skill | What it gives you |
|---|---|
| **[arch-lens](skills/arch-lens/README.md)** | Deep-module codebase review with parallel interface designers and ready-to-file RFCs |
| **[design-critique](skills/design-critique/README.md)** | A relentless sparring partner using pre-mortem, red teaming, and ATAM questioning |
| **[review-api-design](skills/review-api-design/README.md)** | Pre-implementation REST API review with severity-rated findings across 10 domains |
| **[agentic-skeleton-dir-structure](skills/agentic-skeleton-dir-structure/README.md)** | Interactive scaffolder for Agent-OS v3 and Spec-Driven Development repos |

### Shipping & docs

| Skill | What it gives you |
|---|---|
| **[git-commit-pr-message](skills/git-commit-pr-message/README.md)** | Conventional Commits, PRs, and changelogs with secret scanning *(manual-only)* |
| **[readme-writer](skills/readme-writer/README.md)** | Repo-grounded `README.md` files built to hook readers and drive adoption |
| **[contributing-writer](skills/contributing-writer/README.md)** | Human + AI-agent `CONTRIBUTING.md` guides aligned to live GitHub rules *(manual-only)* |

### Notes, transcripts & session flow

| Skill | What it gives you |
|---|---|
| **[vault-scribe](skills/vault-scribe/README.md)** | Polished Obsidian/GFM notes with secret redaction and zero-token transcript tidying |
| **[export-vault-note](skills/export-vault-note/README.md)** | Portable zip/tar.gz bundles of an Obsidian note and every linked image *(manual-only)* |
| **[handoff](skills/handoff/README.md)** | Lossless JSON session snapshots so new chats pick up right where you left off |
| **[respond-with-html](skills/respond-with-html/README.md)** | Clean, paste-ready HTML preview in `cmux` browser with copy button, format toggles, and multi-response tabs *(manual-only)* |

### Build & audit your own setup

| Skill | What it gives you |
|---|---|
| **[create-a-skill](skills/create-a-skill/README.md)** | End-to-end skill authoring, evals, trigger optimization, and `.skill` packaging |
| **[agent-os-profile-critique](skills/agent-os-profile-critique/README.md)** | Audits Agent OS v3 profiles and standards with severity tags and confidence attribution |

## Contribute

Built a workflow your agent actually follows? Share it — your playbook could save someone hours.

1. Read [CONTRIBUTING.md](./CONTRIBUTING.md) for branching, PR, and Definition of Done rules.
2. Follow [docs/skill-authoring-and-evals.md](./docs/skill-authoring-and-evals.md) for layout, frontmatter, and evals.
3. Add a dedicated `skills/<name>/README.md`, register it in [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json), add one row above, and log it in [CHANGELOG.md](./CHANGELOG.md).

Not sure where to start? Pick up an open [issue](https://github.com/psenger/ai-agent-skills/issues) or [request a skill](https://github.com/psenger/ai-agent-skills/issues/new?template=feature_request.yml).

## License

MIT — see [LICENSE](./LICENSE). Copyright (c) 2026 Philip A Senger.

*(Note: `create-a-skill` and `review-api-design` include material under Apache-2.0 and CC-BY-4.0 respectively; see each skill's folder for attribution.)*

---

<div align="center">

**One command. Thirteen proven playbooks. Better output on every run.**

[Install Now](#quick-start) • [Report a Bug](https://github.com/psenger/ai-agent-skills/issues/new?template=bug_report.yml) • [Request a Skill](https://github.com/psenger/ai-agent-skills/issues/new?template=feature_request.yml) • [Contributing](./CONTRIBUTING.md)

</div>

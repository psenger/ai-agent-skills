# agentic-skeleton-dir-structure

Interactively scaffolds production-ready directory structures for agentic AI projects with [Agent-OS v3](https://github.com/buildermethods/agent-os) (Builder Methods) and Spec-Driven Development (SDD) baked in.

## Invocation

```text
/agentic-skeleton-dir-structure [single|mono|multi-lang]
```

Pass a repo pattern argument to skip the first question, or invoke naturally:

- *"Set up a new project for an agentic AI service"*
- *"Scaffold a mono-repo for my full-stack TypeScript app"*
- *"Initialize an Agent-OS project layout"*

## What it does

1. **Detects existing files** — warns before overwriting anything in the target directory (including any existing `CLAUDE.md`).
2. **Asks 6 questions** (one at a time) — repo pattern, platform type, languages, IaC tool, target platform, and agent tooling.
3. **Confirms the plan** — shows a summary table and waits for approval before creating files.
4. **Scaffolds the layout** — creates `CLAUDE.md`, `.claude/`, `agent-os/`, language-specific source directories, `iac/`, `deploy/`, and `docs/`.
5. **Guides next steps** — walks through Agent-OS installation and the SDD workflow loop.

## Supported options

| Dimension | Options |
|---|---|
| Repo pattern | Single Repo, Mono-Repo, Multi-Language Mono-Repo |
| Platform | Frontend, Backend, Full-Stack, Middleware, Agents/AI |
| Language | TypeScript, Python, Go, Java, Rust, Ruby, C#, and more |
| IaC | Terraform, Pulumi, CDK, Bicep, CloudFormation, Helm, Ansible |

## Directory layout

```text
agentic-skeleton-dir-structure/
├── SKILL.md                          Interactive workflow + quality checklist
├── references/
│   ├── repo-patterns.md              Language + platform source layouts
│   ├── iac-patterns.md               IaC layouts + CI/CD + env promotion
│   └── agent-os-guide.md             Agent-OS install, SDD methodology, commands
└── examples/
    ├── single-repo-typescript.md     Single-repo TypeScript API scaffold
    └── mono-repo-fullstack.md        Mono-repo full-stack scaffold
```

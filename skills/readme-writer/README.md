# readme-writer

Generates polished, well-structured `README.md` files for software projects — built as a conversion funnel (**headline → understand → install → first success → deeper docs**) grounded in the repository's actual files.

## Invocation

```text
/readme-writer
```

Also triggers naturally on:

- *"Write a README for this repo"*
- *"Document this project"*
- *"The README is terrible, fix it"*
- *"Make a GitHub landing page for this package"*

## What it does

1. **Intake (auto-detect first)** — inspects manifests (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, etc.), `LICENSE`, `CONTRIBUTING.md`, `CHANGELOG.md`, CI workflows, directory layout, and any existing `README.md`.
2. **Classifies the project** — library/SDK, CLI tool, web app/service, framework/starter, dev tool/plugin, dataset/model, or educational demo — tailoring the README shape accordingly.
3. **Asks only what code can't tell** — batches one quick round of questions for tagline, audience, status, and non-obvious constraints.
4. **Drafts & writes** — code before prose, real runnable commands, relative links, no placeholder residue or marketing fluff. Shows a summary/diff before overwriting an existing `README.md`.

## Prerequisites

- None — uses `Read`, `Grep`, `Write`, and `Edit`.

## Directory layout

```text
readme-writer/
├── SKILL.md                          Intake, structure menu, writing principles
└── references/
    ├── template.md                   Fillable README skeleton with commentary
    └── examples.md                   Good-vs-bad examples by section
```

# Skill authoring and evaluation guide

Detailed reference extracted from [CONTRIBUTING.md](../CONTRIBUTING.md) so the
main contributor guide stays scannable.

## Skill directory layout

```text
skills/<skill-name>/
├── SKILL.md                        Required
│   ├── --- (YAML frontmatter)
│   │   ├── name:                   Kebab-case, max 64 chars (matches folder)
│   │   ├── description:            Max 1024 chars — what it does + when to use
│   │   ├── user-invocable: true    Optional — set for manual slash-only skills
│   │   └── allowed-tools:          Tools this skill may call
│   └── (Markdown instructions)
├── README.md                       Required — detailed skill docs linked from root README.md
├── scripts/                        Optional — bundled helper scripts + unit tests (*.test.mjs / test_*.py)
├── references/                     Optional — one level deep only
│   └── *.md
├── .skillignore                    Optional — exclude .workspace/ from packages
└── .workspace/
    └── evals/
        ├── evals.json              Required — functional test cases (>= 2)
        ├── trigger-evals.json      Required for auto-triggered skills (20 queries)
        └── files/                  Optional — input fixtures
```

## Skill requirements checklist

- [ ] Directory name: lowercase-hyphenated (`kebab-case`), max 64 characters
- [ ] `SKILL.md` frontmatter has `name`, `description`, and `allowed-tools`
- [ ] `name` matches the directory name exactly
- [ ] `SKILL.md` body under 500 lines (move deep detail to `references/*.md`)
- [ ] Dedicated `skills/<skill-name>/README.md` exists and stays up to date with `SKILL.md` and bundled scripts
- [ ] Bundled scripts under `scripts/` have unit tests and **all** tests pass
- [ ] Reference files one level deep — no chained references
- [ ] `.skillignore` excludes `.workspace/` when eval artifacts are present
- [ ] No secrets, credentials, or PII anywhere
- [ ] `evals.json` has at least 2 functional test cases with `expectations` arrays
- [ ] For **auto-triggered** skills: `trigger-evals.json` has 20 queries
      (10 should-trigger, 10 should-not-trigger) and achieves **≥ 95% (19/20)**
- [ ] For **manual-only** skills (`user-invocable: true`, e.g.,
      `export-vault-note`, `contributing-writer`): state *"Use only when the
      user explicitly invokes `/<skill-name>`."* in `description`;
      `trigger-evals.json` is not required
- [ ] New skill registered in `README.md`, `.claude-plugin/marketplace.json`,
      and `CHANGELOG.md` (`## [Unreleased]` → `### Added`)

## Writing a good description

The `description` field is the only text loaded before a skill activates.

- **Auto-triggered skills**: Start with what the skill does (*"Generates..."*,
  *"Reviews..."*), include specific trigger phrases and file types, and add
  *"Make sure to use this skill whenever..."* to reduce under-triggering.
- **Manual-only skills**: State the capability clearly and end with *"Use only
  when the user explicitly invokes `/<skill-name>`."*
- Avoid overly broad phrasing that overlaps with sibling skills.

## Running evaluations

### Functional evals (`evals.json`)

Tests whether the skill produces correct outputs against objectively verifiable
`expectations`. Invoke `/create-a-skill` to run functional evals against
`skills/<skill-name>`. Results land in `.workspace/iteration-N/`.

### Trigger accuracy evals (`trigger-evals.json`)

Applies to **auto-triggered** skills in `skills/` only (not manual-only
`user-invocable: true` skills or `.claude/skills/` workflow helpers).

Run from your installed `create-a-skill` directory (`<create-a-skill-dir>`):

```bash
python3 -m scripts.run_loop \
  --eval-set <repo-root>/skills/<skill-name>/.workspace/evals/trigger-evals.json \
  --skill-path <repo-root>/skills/<skill-name> \
  --model <model-id> \
  --max-iterations 5 \
  --verbose
```

For a single baseline diagnostic pass (no edits):

```bash
python3 -m scripts.run_loop \
  --eval-set <repo-root>/skills/<skill-name>/.workspace/evals/trigger-evals.json \
  --skill-path <repo-root>/skills/<skill-name> \
  --model <model-id> \
  --max-iterations 1 \
  --holdout 0 \
  --report none \
  --verbose
```

Target: **95% (19/20 correct)**. When `run_loop` reports a better description
(`best_description`), copy it into `SKILL.md` frontmatter and re-run.

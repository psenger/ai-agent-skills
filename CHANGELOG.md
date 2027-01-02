# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.4.0] - 2027-01-02

### Added

- **respond-with-html** — Render agent responses as clean, safe, paste-ready HTML in a `cmux` browser surface (with OS default browser fallback), featuring **Copy HTML** / **Copy Raw Source** with a fixed-width green confirmation badge, light mode default with **White text (dark)** toggle, live toggles (**Tables**, **Hyperlinks**, **Double `<br>`**, **Headings**), multi-response numbered tabs (`1. Tony`, `2. Beth`), neutral summary and bold `Created` timestamp outside `#content`, in-place tab reload via `scripts/open-html.sh`, and reload chime. ([#71](https://github.com/psenger/ai-agent-skills/issues/71))

## [2.3.1] - 2026-12-30

### Security

- **export-vault-note** — Replace the dynamically generated `/tmp/export_vault_note.py` heredoc with a bundled `scripts/export_vault_note.py` script that enforces vault-root containment for note and image paths, skips absolute image paths, and avoids globbing on note content. ([#67](https://github.com/psenger/ai-agent-skills/issues/67))
- **git-commit-pr-message, agentic-skeleton-dir-structure, review-api-design** — Quote shell variable expansions in `git-commit-pr-message`, align `agent-os-guide.md` with the pinned-tag `git clone` and script-review guidance in `SKILL.md`, and add an untrusted-data trust-boundary note for `$ARGUMENTS` in `review-api-design`. ([#67](https://github.com/psenger/ai-agent-skills/issues/67))

### Added

- **CI** — Add `.github/workflows/security.yml`, `.gitleaks.toml`, and `scripts/check_skills.py` to validate JSON files, Python syntax, relative Markdown links, skill security patterns, Bandit findings, and secrets on PRs, pushes to `main`, and a weekly schedule. ([#67](https://github.com/psenger/ai-agent-skills/issues/67))

## [2.3.0] - 2026-12-30

### Added

- **contributing-writer** — Generate, update/sync, and grade `CONTRIBUTING.md` files for both human developers and AI coding agents. User-invocable only (`/contributing-writer`). Covers the full SDLC (including how to cut branches aligned with GitHub settings via optional read-only `gh` CLI checks), `CODEOWNERS` review flows, agentic SDLC boundaries, specs and artifacts lifecycle, progressive disclosure to `docs/*.md`, TDD/BDD testing gates and checkable DoD, deployment/artifact distribution, and a 16-point grading rubric (`references/rubric.md`). ([#55](https://github.com/psenger/ai-agent-skills/issues/55))
- **vault-scribe** — Bundle `scripts/tidy-transcript.mjs` with unit tests (`scripts/tidy-transcript.test.mjs`) to deterministically and idempotently tidy `## Transcript` sections (whitespace, repeated `## <title> - Transcript` headers, `### HH:MM:SS` → `[HH:MM:SS]` markers, `### Transcription ended after ...` → `[Transcription ended after ...]`, and blank-line collapsing outside the fence) and run it automatically after the `[REDACTED]` secret scan. ([#53](https://github.com/psenger/ai-agent-skills/issues/53))
- **docs** — Add dedicated `README.md` files for all remaining 9 skills so all 12 skills under `skills/` are self-documented. ([#54](https://github.com/psenger/ai-agent-skills/issues/54))
- **assets** — Add custom hero banner (`assets/hero.svg`) and `1280×640` GitHub social preview image (`assets/social-preview.svg`, `assets/social-preview.png`). ([#54](https://github.com/psenger/ai-agent-skills/issues/54), [#61](https://github.com/psenger/ai-agent-skills/issues/61))

### Changed

- **contributing-writer** — Require explicitly naming the branching model, and tighten the Definition of Done (DoD) template and rubric Criterion 7 for **all** tests passing, maintained docs/READMEs, and surgical issue-scoped changes. ([#57](https://github.com/psenger/ai-agent-skills/issues/57), [#63](https://github.com/psenger/ai-agent-skills/issues/63))
- **README & marketplace** — Refactor root `README.md` to be lightweight and link out to per-skill `README.md` files, and reconcile `.claude-plugin/marketplace.json` to register all 12 skills (`readme-writer`, `agentic-skeleton-dir-structure`, `review-api-design`). Bump `vault-scribe` and `contributing-writer` to `1.1.0` and `plugin.json` to `2.3.0`. ([#54](https://github.com/psenger/ai-agent-skills/issues/54))
- **CONTRIBUTING & authoring docs** — Sync `CONTRIBUTING.md` with live GitHub Flow ruleset/templates, add the bundled-scripts unit-test gate, tighten DoD, and add `README.md` + `scripts/` to `docs/skill-authoring-and-evals.md`. ([#57](https://github.com/psenger/ai-agent-skills/issues/57), [#63](https://github.com/psenger/ai-agent-skills/issues/63))

### Fixed

- **release** — Update `/release` skill (`CUT RELEASE` phase) to open a `chore/release-vX.Y.Z` PR instead of pushing release commits directly to `main`, and tag post-merge; remove the known-gap note from `CONTRIBUTING.md`. ([#25](https://github.com/psenger/ai-agent-skills/issues/25))

## [2.2.1] - 2026-05-24

### Fixed

- **vault-scribe** — Scan transcript appendix for credentials (API keys, tokens, passwords, connection strings, private key blocks) before appending; replace matches with `[REDACTED]`. ([#43](https://github.com/psenger/ai-agent-skills/issues/43))
- **agentic-skeleton-dir-structure** — Add prompt-injection trust boundary for scaffolding answers (reject adversarial input, treat values as literal data), validate all scaffold variables against an allowed-value list before constructing shell commands, and pin the Agent OS clone to a specific release tag with a mandatory script-review step before execution. ([#46](https://github.com/psenger/ai-agent-skills/issues/46))
- **agentic-skeleton-dir-structure** — Require users to review installed Agent OS config files (`CLAUDE.md`, `.claude/commands/agent-os/`, `agent-os/standards/`) before opening Claude Code in the new project to prevent blindly trusting third-party agent instructions. ([#47](https://github.com/psenger/ai-agent-skills/issues/47))
- **agent-os-profile-critique** — Remove `Bash` from `allowed-tools` (eliminates shell-based credential exposure and destructive-command surface), add explicit `~/.claude` and file-deletion prohibitions to the `Don't` section, cross-reference external content handling in the version-awareness read, and harden `run-trigger-eval.sh` with an `ENGINE_DIR` existence check and a temp-dir guard on sandbox cleanup. ([#45](https://github.com/psenger/ai-agent-skills/issues/45))
- **git-commit-pr-message** — Treat fetched GitHub issue and PR bodies as untrusted data: add an "External Content Handling" section with boundary markers and a reaction protocol for injected instructions, cross-referenced in the ticket-lookup and PR-context steps. ([#44](https://github.com/psenger/ai-agent-skills/issues/44))

## [2.2.0] - 2026-05-23

### Added

- **export-vault-note** — Export a single Obsidian vault note and all its linked images into a portable zip or tar.gz archive. User-invocable only (`/export-vault-note`). Supports both formats, auto-detects vault root via `.obsidian/`, prompts for output location before proceeding, resolves bare wiki-links vault-wide, and warns on missing or external images. ([#41](https://github.com/psenger/ai-agent-skills/issues/41))

## [2.1.2] - 2026-05-16

### Fixed

- **SECURITY** — Replace GitHub placeholder template with a real security policy: correct supported-versions table (v2.x), private vulnerability reporting via GitHub Security Advisories, response timeline, coordinated disclosure process, and scope statement. ([#34](https://github.com/psenger/ai-agent-skills/issues/34))

## [2.1.1] - 2026-05-16

### Fixed

- **CODE_OF_CONDUCT** — Replace broken "issue." placeholder with a link to open a GitHub issue so reporters have a real, reachable enforcement contact. ([#35](https://github.com/psenger/ai-agent-skills/issues/35))

## [2.1.0] - 2026-05-16

### Added

- **github** — Convert bug and feature request issue templates to GitHub issue forms (`.yml`) with required-field validation, add `config.yml` to disable blank issues and surface security advisory and Discussions contact links, and add a documentation issue form. ([#36](https://github.com/psenger/ai-agent-skills/issues/36))

## [2.0.1] - 2026-05-16

### Fixed

- **agent-os-profile-critique** — Clear four HIGH-risk findings from the Gen Agent Trust Hub audit (2026-05-11). Runner uses a `mktemp -d` sandboxed `HOME` with `claude -p --bare` auth so the user's `~/.claude` directory is never read, written, renamed, or copied. Python heredoc extracted to a standalone `summarize_eval.py` and `PYTHONPATH` mutation removed. `references/v2-vs-v3.md` no longer documents `rm -rf` against `.claude` directories. `SKILL.md` adds an "External content handling" section with boundary markers and a treat-as-data rule, cross-referenced from audit-workflow steps that read external files. ([#33](https://github.com/psenger/ai-agent-skills/issues/33))

### Changed

- **create-a-skill** — Add additive `--bare-claude` CLI flag to `scripts/run_loop.py` (with matching `--bare` flag on `run_eval.py` and `improve_description.py`) so eval runs in a sandboxed `HOME` can authenticate via `ANTHROPIC_API_KEY` instead of `~/.claude/sessions`. Default off; existing callers unaffected. ([#33](https://github.com/psenger/ai-agent-skills/issues/33))

## [2.0.0] - 2026-05-14

### Removed

- **agent-os-assist** — Remove the skill. It was reference documentation packaged as a `SKILL.md` rather than a procedural skill: no audit-style procedure, no structured output, and references that described how Agent OS works instead of driving a workflow. Triggered too broadly (any mention of Agent OS), duplicated five of its eight reference files with `agent-os-profile-critique`, and set a precedent for documentation-as-skill that diluted the marketplace. Users wanting Agent OS reference should consult the Builder Methods documentation; `agent-os-profile-critique` retains the load-bearing v3 facts it needs for audits. **Breaking change for any marketplace consumer that depended on `agent-os-assist`** — install `agent-os-profile-critique` instead if Agent OS coverage is required. ([#30](https://github.com/psenger/ai-agent-skills/issues/30))

## [1.4.1] - 2026-05-14

### Fixed

- **agent-os-profile-critique** — Add scope note to the "Common audit findings" table in `references/standards.md` so the three `index.yml`-related rows are clearly marked Target B only. Profile source dirs (Target A) and enterprise profile repos (Target C) no longer get a spurious blocking finding for a missing `index.yml` when the model lands on this reference. ([#26](https://github.com/psenger/ai-agent-skills/issues/26))

## [1.4.0] - 2026-05-14

### Changed

- **agent-os-profile-critique** — Three-target audit framework: schema and dedicated checklist for each of profile source directory (Target A, both `standards/`-wrapper and domain-at-root layouts), project install (Target B, called out as a merged artifact with a generated `index.yml`), and enterprise profiles repository (Target C, either `profiles/` wrapper or flat layout). Each checklist lists findings that are structurally impossible for that target so they are no longer produced. Workflow now auto-detects the target via filesystem signals and opens the findings report with the detected target so a misdetection is visible and correctable. Adds inheritance coherence audit: when `config.yml` declares a chain, the audit walks every contributor, builds a per-file contribution map, and surfaces generality leaks, override saturation, cross-level conflicts, and naming mismatches that the override mechanism otherwise hides. ([#27](https://github.com/psenger/ai-agent-skills/issues/27))

## [1.3.1] - 2026-05-12

### Fixed

- **release** — Skill now bumps `marketplace.json` version on existing skill enhancements (minor) and bug fixes / docs (patch), not only when a new skill is added. ([#25](https://github.com/psenger/ai-agent-skills/issues/25))

## [1.3.0] - 2026-05-12

### Changed

- **agent-os-profile-critique** — Add confidence attribution report: each audit finding is now source-tagged (`[ref]`, `[corpus]`, `[both]`) and a Skill Effectiveness Report with model bias disclaimer is appended after every audit. Adds `README.md` documenting all skill capabilities. ([#23](https://github.com/psenger/ai-agent-skills/issues/23))

## [1.2.0] - 2026-05-10

### Added

- **agent-os-assist** — New skill for Agent OS v3 installation, slash commands, profiles, and ticket-to-spec workflows; includes trigger evals and workspace infrastructure. ([#21](https://github.com/psenger/ai-agent-skills/issues/21))
- **agent-os-profile-critique** — New skill that audits and critiques Agent OS v3 profiles and standards with severity-tagged findings (blocking, warning, suggestion); includes review checklists and trigger evals. ([#21](https://github.com/psenger/ai-agent-skills/issues/21))

## [1.1.2] - 2026-04-25

### Fixed

- **marketplace** — Replace ineffective `publish: false` frontmatter with `metadata.internal: true` on workflow skills (`start`, `release`, `conventions`) — the only field the `skills` CLI (v1.5.1) actually checks to suppress discovery. ([#19](https://github.com/psenger/ai-agent-skills/issues/19))

## [1.1.1] - 2026-04-25

### Fixed

- **marketplace** — Add `publish: false` frontmatter to project-local workflow skills (`start`, `release`, `conventions`) and a root `.skillignore` excluding `.claude/` so `npx skills add` no longer surfaces them. ([#17](https://github.com/psenger/ai-agent-skills/issues/17))

## [1.1.0] - 2026-04-25

### Added

- **handoff** — New skill that saves or loads a structured JSON snapshot of session state (schema v2.0.0) so work can resume cleanly in a new session or be handed to a sub-agent. Supports CREATE (default timestamped path or explicit filename) and RESUME (load most-recent or named file) workflows. Proactively suggests a handoff after 5+ file edits or a major decision. ([#14](https://github.com/psenger/ai-agent-skills/issues/14))

## [1.0.0] - 2026-04-17

### Added

- **readme-writer** — New skill that generates polished `README.md` files for software projects. Four-step workflow: intake (auto-detect repo metadata, classify project type), structure (section menu), write (centered header/footer, code before prose, no marketing), output. Includes reference template, good-vs-bad examples, and evaluation workspace ([#11](https://github.com/psenger/ai-agent-skills/issues/11))
- **vault-scribe** — Two new note types: `how-to` (step-by-step instructional guides) and `technical` (architecture docs, RFCs, ADRs, system specs). Promotes `version` to a core field on all note types. Adds reusable Review & Governance fields (`reviewers`, `signoff`, `revision_notes`, `published`). Expands `strategy` type with `prepared_for` and `quarter`. Adds Finance, How-To, Legal & Compliance, and Operations categories. Includes worked examples for both new note types ([#10](https://github.com/psenger/ai-agent-skills/issues/10))

### Changed

- **review-api-design** — Evaluation outputs moved to `.workspace/` directory; `.skillignore` consolidated to exclude `.workspace/` alongside `evals/`

## [0.6.0] - 2026-03-22

### Added

- **review-api-design** — Planning-phase REST API design review skill with 10 domain-specific reference checklists, structured output format, severity-rated findings, source citations, and 3 eval test cases ([#7](https://github.com/psenger/ai-agent-skills/issues/7))
- CHANGELOG.md with retroactive project history
- `.skillignore` for review-api-design to exclude evals from packaging

## [0.5.0] - 2026-03-22

### Added

- **create-a-skill** — Skill authoring assistant covering full lifecycle: interview, draft, eval, iterate, description optimization, and packaging
- Updated README with marketplace installation instructions

## [0.4.0] - 2026-03-22

### Added

- **arch-lens** — Seven-step interactive architectural review using Ousterhout's deep-module principle with parallel sub-agent interface design and RFC generation ([#5](https://github.com/psenger/ai-agent-skills/issues/5))

## [0.3.0] - 2026-03-22

### Added

- **design-critique** — Structured design critique and plan stress-testing using pre-mortem, red teaming, and ATAM techniques ([#3](https://github.com/psenger/ai-agent-skills/issues/3))

## [0.2.0] - 2026-03-22

### Fixed

- **vault-scribe** — Prohibit incompatible TOC directives, document correct approach ([#1](https://github.com/psenger/ai-agent-skills/issues/1))

## [0.1.0] - 2026-03-22

### Added

- **vault-scribe** — Obsidian vault Markdown conversion skill
- **agentic-skeleton-dir-structure** — Project scaffolding skill for Agent-OS v3
- **git-commit-pr-message** — Git commit, PR, and changelog workflow skill
- Initial project structure and README

[Unreleased]: https://github.com/psenger/ai-agent-skills/compare/v2.4.0...HEAD
[2.4.0]: https://github.com/psenger/ai-agent-skills/compare/v2.3.1...v2.4.0
[2.3.1]: https://github.com/psenger/ai-agent-skills/compare/v2.3.0...v2.3.1
[2.3.0]: https://github.com/psenger/ai-agent-skills/compare/v2.2.1...v2.3.0
[2.2.1]: https://github.com/psenger/ai-agent-skills/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/psenger/ai-agent-skills/compare/v2.1.2...v2.2.0
[2.1.2]: https://github.com/psenger/ai-agent-skills/compare/v2.1.1...v2.1.2
[2.1.1]: https://github.com/psenger/ai-agent-skills/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/psenger/ai-agent-skills/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/psenger/ai-agent-skills/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/psenger/ai-agent-skills/compare/v1.4.1...v2.0.0
[1.4.1]: https://github.com/psenger/ai-agent-skills/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/psenger/ai-agent-skills/compare/v1.3.1...v1.4.0
[1.3.1]: https://github.com/psenger/ai-agent-skills/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/psenger/ai-agent-skills/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/psenger/ai-agent-skills/compare/v1.1.2...v1.2.0
[1.1.2]: https://github.com/psenger/ai-agent-skills/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/psenger/ai-agent-skills/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/psenger/ai-agent-skills/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/psenger/ai-agent-skills/compare/v0.6.0...v1.0.0
[0.6.0]: https://github.com/psenger/ai-agent-skills/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/psenger/ai-agent-skills/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/psenger/ai-agent-skills/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/psenger/ai-agent-skills/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/psenger/ai-agent-skills/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/psenger/ai-agent-skills/releases/tag/v0.1.0

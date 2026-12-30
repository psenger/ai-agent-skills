# vault-scribe

Converts transcripts, video summaries, meeting notes, brainstorming sessions, strategy documents, and rough notes into polished, GitHub-compatible Obsidian vault Markdown with type-aware YAML frontmatter and callout blocks.

## Invocation

```text
/vault-scribe [note-type]
```

**Note types:** `article`, `how-to`, `technical`, `meeting`, `brainstorming`, `strategy`, `deep-research`

**Examples:**

```text
/vault-scribe article
/vault-scribe meeting
/vault-scribe brainstorming
/vault-scribe strategy
/vault-scribe deep-research
```

Pass no argument to let the skill infer the type from the source material (or ask if ambiguous).

## What it does

1. **Analyses the source material** — extracts the core topic, audience, structure, examples, warnings, and quotes.
2. **Generates YAML frontmatter** — applies the core schema plus type-specific required fields from [`references/FRONT-MATTER.md`](references/FRONT-MATTER.md).
3. **Structures the body** — uses GFM-first Markdown, callout blocks (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`), fenced code blocks, reference tables, and a closing `[!abstract]` TL;DR.
4. **Appends & secures the transcript** — when a transcript is present, scans it for sensitive values (API keys, tokens, URL passwords, DSNs, private key blocks) and replaces matches with `[REDACTED]`.
5. **Auto-tidies the transcript** — runs the bundled [`scripts/tidy-transcript.mjs`](scripts/tidy-transcript.mjs) script without asking whenever the note contains a `## Transcript` section.

## Transcript tidying (`scripts/tidy-transcript.mjs`)

The bundled Node.js script cleans raw transcripts (e.g., Google Meet exports) deterministically without spending model tokens:

- **Inside the code fence**: removes blank lines, trailing spaces, and repeated spaces; drops repeated `## <title> - Transcript` headers; converts `### 00:00:15` headings to `[00:00:15]` markers with one blank line before each block; converts `### Transcription ended after 01:02:17` to `[Transcription ended after 01:02:17]`.
- **Outside the code fence** (within `## Transcript`): collapses runs of blank lines to one.
- **Idempotent**: leaves spoken words unchanged; a second run prints `already tidy` and makes no changes.

Run manually or verify with tests:

```bash
node skills/vault-scribe/scripts/tidy-transcript.mjs <note.md>
node --test skills/vault-scribe/scripts/tidy-transcript.test.mjs
```

## Prerequisites

- **Node.js** (standard library only) for `scripts/tidy-transcript.mjs` and its tests when processing notes with a `## Transcript` section.

## Directory layout

```text
vault-scribe/
├── SKILL.md                          Workflow, redaction rules, quality checklist
├── scripts/
│   ├── tidy-transcript.mjs           Deterministic, idempotent transcript tidier
│   └── tidy-transcript.test.mjs      Unit tests (node:test)
├── references/
│   ├── FRONT-MATTER.md               Frontmatter schemas for all note types
│   ├── CALLOUTS.md                   GFM Alerts + Obsidian callout reference
│   ├── EMBEDS.md                     Image + embed syntax (GFM + Obsidian)
│   └── MARKDOWN-SYNTAX.md            Links, tags, math, diagrams, footnotes
└── examples/
    ├── article-example.md            Article with callouts + code blocks
    ├── how-to-example.md             Step-by-step how-to guide
    ├── meeting-brainstorm-example.md Brainstorming session
    ├── technical-example.md          Technical architecture note
    └── transcript-example.md         Article with transcript appendix
```

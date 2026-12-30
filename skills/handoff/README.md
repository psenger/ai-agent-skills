# handoff

Saves or loads a structured JSON snapshot of session state so work can resume cleanly in a new session, switch phases, or be delegated to a sub-agent without lossy context compaction.

## Invocation

```text
/handoff                          # save to .claude/handoffs/<timestamp>-<slug>.json
/handoff auth-refactor.json       # save to explicit path
/handoff load auth-refactor.json  # resume from file
```

Also triggers naturally on *"save state"*, *"context rot"*, *"create a handoff"*, *"I need a clean start"*, *"load handoff"*, or *"continue where we left off"*.

## Modes

| Mode | When to use |
|---|---|
| **CREATE** | Session approaching 300–400k tokens, switching task phases, delegating to a sub-agent, or starting fresh |
| **RESUME** | Loading a prior snapshot to continue exactly where the previous session left off |

## Why it beats `/compact`

Compaction is lossy and exhibits recency bias. The explicit JSON schema defined in [`references/schema.md`](references/schema.md) forces every key field to be captured:

- Primary goal and acceptance criteria
- Decisions made (and why)
- Completed and pending steps
- Constraints and discovered issues
- Modified files

## Prerequisites

- None — uses only `Read` and `Write`.

## Directory layout

```text
handoff/
├── SKILL.md                          CREATE / RESUME workflow
└── references/
    └── schema.md                     Structured JSON handoff schema
```

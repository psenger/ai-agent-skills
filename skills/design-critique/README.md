# design-critique

Structured design critique and plan stress-testing. Acts as a relentless interviewer drawing on pre-mortem analysis, red teaming, and ATAM (Architecture Tradeoff Analysis Method) to challenge technical architectures, product plans, and feature designs rather than validate them.

## Invocation

```text
/design-critique [topic, file, or artifact to critique]
```

Also triggers naturally on:

- *"Grill me on this architecture"*
- *"Stress-test this plan"*
- *"Pre-mortem this feature design"*
- *"Red team my approach"*
- *"Critique this"*

## Session flow

1. **Orient** — silently explores relevant files or codebase context before asking anything.
2. **Anchor** — opens with one scoping question: what you are building and what the biggest risk is.
3. **Drill** — asks one sharp question at a time, following the highest-risk thread first.
4. **Surface gaps** — calls out unstated assumptions, missing pieces, and unresolved dependencies.
5. **Close** — summarizes what held up, what didn't, and what needs resolution before proceeding.

## Question patterns

| Pattern | Focus |
|---|---|
| *What happens when X fails?* | Failure modes |
| *What does the alternative look like?* | Trade-off articulation |
| *How would you know if this is wrong?* | Falsifiability |
| *What's the cost of reversing this?* | Reversibility |
| *Walk me through the worst case.* | Pre-mortem |
| *What quality attribute does this sacrifice?* | ATAM trade-off probe |

## Prerequisites

- None. Read-only file access (`Read`, `Grep`, `Glob`) is optional and improves grounding when reviewing a repo.

## Directory layout

```text
design-critique/
└── SKILL.md                          Interviewing principles, patterns, session flow
```

# arch-lens

Seven-step interactive architectural review anchored in Ousterhout's deep-module principle (small interface, large implementation). Explores a codebase organically for shallow modules, hidden coupling, and untestable seams, then produces competing interface designs and an RFC action file.

## Invocation

```text
/arch-lens [path/to/scope]
```

Pass an optional path to scope the analysis to a subdirectory; omit it to review the whole repo. Also triggers on phrases like *"arch review"*, *"find shallow modules"*, *"module depth"*, *"Ousterhout"*, *"testability audit"*, or *"architectural friction"*.

## What it does

1. **Explore** — spawns an Explore sub-agent that navigates the codebase naturally and records friction (concept scatter, shallow interfaces, unreachable test seams, hidden orchestration).
2. **Candidates** — groups observations into up to 8 candidate clusters with coupling reasons, call patterns, shared types, dependency categories, and tests that boundary tests would replace.
3. **Pick** — pauses for you to choose a cluster and angle.
4. **Frame** — defines the problem statement, dependency category, blast radius, and current test boundary.
5. **Design** — spawns 3–4 parallel sub-agents to propose competing deep-module interfaces under distinct constraints (minimise, maximise flexibility, optimise for the common caller, ports & adapters).
6. **Compare & recommend** — presents side-by-side trade-offs and a concrete recommendation.
7. **Write RFCs** — outputs `arch-rfcs-YYYY-MM-DD.md` at the project root, ready for GitHub MCP or ROVO (Jira) MCP.

## Dependency categories

| Category | Meaning | Testing approach |
|---|---|---|
| In-process | Pure computation, no I/O | Test directly — no adapters |
| Local-substitutable | Infrastructure with a high-fidelity stand-in | PGLite, in-memory FS, etc. |
| Remote but owned | Your services across a network boundary | Ports & adapters with in-memory adapter |
| True external | Third-party services you don't control | Mock at the boundary |

## Prerequisites

- **git** — used for churn analysis (`Bash(git *)`). No other external tools required.

## Directory layout

```text
arch-lens/
├── SKILL.md                          Workflow summary + behavioural rules
└── references/
    ├── WORKFLOW.md                   Full step-by-step detail & Explore prompt
    ├── DETECTION-PATTERNS.md         Friction vocabulary & dependency categories
    ├── INTERFACE-DESIGN.md           Sub-agent brief template & constraints
    └── RFC-FILE-FORMAT.md            RFC output format & metadata mapping
```

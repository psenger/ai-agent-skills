# review-api-design

Reviews REST API designs **during the planning phase** — before implementation — against security, resilience, design, extensibility, and operational best practices. Produces structured findings with severity levels, source citations, and a readiness assessment.

## Invocation

```text
/review-api-design [paste or describe your API design]
```

**Example:**

```text
/review-api-design POST /users, GET /users/{id}, DELETE /users/{id}
```

Works most reliably when invoked explicitly, and also triggers on *"review my API"*, *"API design review"*, *"REST review"*, or *"vet this API"*.

## What it does

1. **Gathers context** — asks about domain, consumers, scale, auth requirements, and deployment (skipping anything already answered in the input).
2. **Loads relevant references** — reads only the applicable checklists from the 10 domain files below.
3. **Conducts a systematic review** — evaluates endpoints, contracts, security, error handling, extensibility, and resilience.
4. **Writes a structured review** — summary table, detailed findings (What / Why / Recommendation with citations from [`references/sources.md`](references/sources.md)), gap analysis, and readiness assessment.

## Review domains

| Reference | Covers |
|---|---|
| `design-principles.md` | Naming, versioning, CRUD, idempotency, health checks, tracing |
| `design-extensibility.md` | Arity, metadata escape hatches, SOLID, response evolution |
| `payloads-errors.md` | Response structure, pagination, RFC 9457 errors, IDs |
| `security-auth.md` | Zero trust, OAuth 2.0/2.1, RBAC/ABAC, JWT, rate limiting |
| `security-defense.md` | Enumeration, CSRF, CORS, input validation, OWASP API Top 10 |
| `resilience.md` | Retries, circuit breakers, timeouts, caching, observability |
| `api-communication-patterns.md` | REST vs GraphQL vs WebSockets vs SSE |
| `api-gateways.md` | Gateway patterns and product comparison |
| `human-aspect.md` | Adoption, documentation, NFRs, testing strategy |
| `pragmatism.md` | Dependencies, framework lock-in, build vs buy |

## License

This skill's content is licensed under CC-BY-4.0 (see `SKILL.md` frontmatter); source material derives from [Best-Practices-For-Rest-API](https://github.com/psenger/Best-Practices-For-Rest-API).

## Directory layout

```text
review-api-design/
├── SKILL.md                          Workflow + output format + example
└── references/
    ├── api-communication-patterns.md
    ├── api-gateways.md
    ├── design-extensibility.md
    ├── design-principles.md
    ├── human-aspect.md
    ├── payloads-errors.md
    ├── pragmatism.md
    ├── resilience.md
    ├── security-auth.md
    ├── security-defense.md
    └── sources.md                    Consolidated citations
```

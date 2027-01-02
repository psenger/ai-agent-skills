# respond-with-html

Renders an agent response as clean, safe, paste-ready HTML inside a new `cmux` browser surface (falling back automatically to the OS default browser when `cmux` is unavailable). A sticky toolbar kept outside `#content` gives you one-click copying, live format toggles, and multi-response tabs.

## Invocation

```text
/respond-with-html
/respond-with-html email Tony and Beth about the trip with hotel link and flight table
update response 1 with "let's grab lunch Monday too"
```

Manual-only skill (`user-invocable: true`). Invoke explicitly with `/respond-with-html`, then iterate with `update response <N> with ...`.

## Features

| Feature | Behavior |
|---|---|
| **Copy HTML** | Writes `text/html` and `text/plain` via `ClipboardItem`, with automatic `execCommand('copy')` fallback for `file://` WKWebView/Safari. Shows a fixed-width green confirmation badge so buttons never shift. |
| **Copy Raw Source** | Copies the inner HTML markup of `#content` as plain text for CMS or ticketing editors. |
| **Safe semantic HTML** | Restricts `#content` to standard tags (`h1` to `h3`, `p`, `br`, `hr`, `strong`, `em`, `blockquote`, `ul`/`ol`/`li`, `a` with `http`/`https`/`mailto`/`tel`, `table`, `code`/`pre`). Uses `<ol>` for required sequences and bold lead-ins on `<ul>` items. |
| **Light default + dark toggle** | Defaults to black text on white so dark-mode systems never copy invisible white text. Includes a **White text (dark)** toggle. |
| **Live format toggles** | Auto-shown when relevant: **Tables** (flatten to key-value `<ul>`), **Hyperlinks** (expand to `label (url)`), **Double `<br>`** (replace `<p>` boundaries with `<br><br>`), and **Headings** (convert to `<p><strong>...</strong></p>`). |
| **Multi-response tabs** | Wraps multiple drafts in `<section data-label="...">` with auto-numbered tabs (`1. Tony`, `2. Beth`), per-tab toggles, scoped copy, and a single edit hint (`update response 1 with ...`). |
| **Metadata outside copy box** | Displays a wrapping neutral summary and bold `Created` timestamp in the toolbar. |
| **In-place reload & chime** | Reuses and reloads an existing `cmux` browser tab for the same `/tmp/respond-with-html-<slug>.html` path instead of opening duplicates, and plays a chime on load. |

## Examples

- **Emails with links and schedules:** `/respond-with-html email Tony and Beth with our hotel link and flight table` opens `1. Tony` and `2. Beth` in one tab. Toggle **Tables** off if your email client strips tables, then click **Copy HTML**.
- **Iterating on one draft:** `update response 1 with "let's meet at noon"` edits only tab 1, leaves tab 2 intact, updates the `Created` timestamp, and reloads the open `cmux` browser tab.
- **Google Meet / external URLs:** `https://meet.google.com/...` renders as a clickable link with **Hyperlinks** ON, or `Join Google Meet (https://meet.google.com/...)` when OFF.
- **Raw HTML for tools:** Click **Copy Raw Source** to paste clean semantic markup into a CMS or ticketing editor.

## Prerequisites

- Optional: `cmux` CLI with an active `cmux` session. Falls back to `open` (macOS) or `xdg-open` (Linux).
- Python 3 (used by `scripts/open-html.sh` to build `file://` URLs and match existing `cmux` browser tabs).

## Directory layout

```text
respond-with-html/
├── SKILL.md                  Workflow, HTML rules, tab naming, and copy behavior
├── README.md                 User guide and examples
├── assets/
│   └── template.html         Standalone HTML template with toolbar, toggles, and tabs
└── scripts/
    └── open-html.sh          Reuses/reloads existing cmux tab or opens default browser
```

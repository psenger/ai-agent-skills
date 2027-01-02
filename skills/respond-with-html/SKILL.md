---
name: respond-with-html
description: >
  Render a response as clean, safe, paste-ready HTML inside a new cmux browser surface
  (or the default OS browser if cmux is unavailable), with a one-click Copy button that
  copies formatted HTML to the clipboard for pasting into email clients, docs, wikis,
  and other rich-text services. Use when the user invokes /respond-with-html or asks to
  view, preview, or copy a response as HTML in cmux or a browser.
compatibility: >
  Optional: cmux CLI with an active cmux session for opening in a cmux browser surface.
  Falls back automatically to the OS default browser (open on macOS, xdg-open on Linux).
allowed-tools: Read Write Bash
---

# Respond with HTML

Render a response as a standalone, paste-ready HTML page and open it in a new **cmux browser** surface (falling back to the default OS browser when cmux is not installed or not running). The page displays a sticky toolbar with Copy buttons so the user can paste the formatted HTML directly into email clients (Gmail, Outlook, Apple Mail), Google Docs, Notion, Slack, or any service that accepts HTML paste.

## Workflow

1. **Draft the response body using only safe, standard HTML.**
   Restrict the body placed inside `<div id="content">` to normal, universally supported HTML elements and safe links:
   - **Structure & text:** `<h1>`, `<h2>`, `<h3>`, `<p>`, `<br>`, `<hr>`, `<strong>`, `<em>`, `<blockquote>`
   - **Lists:**
     - Choose `<ol>` when the items form a required sequence (ordered steps, chronological instructions, or a procedure where order matters). Use `<ul>` for unordered sets of points, options, or details.
     - Start every bulleted item (`<ul><li>`) with a `<strong>` lead-in naming what the item applies to, followed by a colon and the detail (for example, `<li><strong>Outbound (Thu 7 Jan):</strong> QF7 SYD 2:05 PM &rarr; DFW 12:30 PM</li>`).
   - **Links:** `<a href="https://...">label</a>` (only `http://`, `https://`, `mailto:`, and `tel:` schemes)
   - **Tables (when data calls for it):** `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`
   - **Inline/block code (only when sharing code):** `<code>`, `<pre>`

   - Do not include `<script>`, `<style>`, `<iframe>`, `<form>`, `<input>`, `<object>`, `<embed>`, event handlers (`on*`), `javascript:`/`data:` URLs, or layout CSS inside `#content`. Email clients and rich-text editors strip or break scripts, styles, and complex layout tags, so keeping `#content` pure semantic HTML ensures clean pasting everywhere.

2. **Build the standalone HTML file from the template.**
   Read [assets/template.html](assets/template.html), then replace:
   - `{{TITLE}}`: a short, human-readable HTML-escaped title (e.g., `Reply to Tony: January Trip`)
   - `{{SUMMARY}}`: one short, neutral line describing the subject (do not use the word "replies" unless the user called it a reply; shown outside the copy box)
   - `{{CREATED}}`: local date and time when the file was generated (e.g., `2027-01-02 17:12 +11:00`, shown outside the copy box)
   - `{{CONTENT}}`: the clean, semantic HTML fragment from step 1

   Write the result to a temporary `.html` file using a stable, descriptive slug for the conversation/topic (do not append a new timestamp when updating an existing reply, so the open tab can be reloaded in place):
   ```
   /tmp/respond-with-html-<slug>.html
   ```
   (On Windows, use `%TEMP%` or Python `tempfile.gettempdir()`.)

3. **Open the file using the bundled helper script.**
   Run:
   ```bash
   bash scripts/open-html.sh /tmp/respond-with-html-<slug>-<timestamp>.html
   ```
   *(If invoking from another working directory, pass the full path to `scripts/open-html.sh` inside this skill folder.)*

   The script checks whether `cmux` is installed and reachable (`cmux identify --json`).
   - **If cmux already has a browser tab open for that file:** reloads that existing surface in place and plays a chime instead of opening a duplicate tab.
   - **If cmux is active with no existing tab for that file:** opens it in a new cmux browser surface with `--focus true` (pass `--no-focus` to keep focus in the current pane) and plays a chime.
   - **If cmux is not detected or fails:** falls back automatically to the OS default browser (`open` on macOS, `xdg-open` on Linux).

4. **Reply briefly to the user.**
   Confirm where it was opened (cmux browser or default browser), mention the file path, and remind them they can click **Copy HTML** to paste formatted content (with links intact) or **Copy Raw Source** for services that expect literal HTML markup.

## Toolbar Controls

The template keeps all toolbar chrome and CSS **outside** `<div id="content">`, so copying never drags buttons or styles into the pasted message.

### Copy Buttons
- **Copy HTML** (primary): Writes both `text/html` and `text/plain` via `ClipboardItem` so email clients and rich-text editors keep formatting and clickable links. If `ClipboardItem` is blocked (common on `file://` URLs in WKWebView/Safari), it falls back to selecting `#content` and running `document.execCommand('copy')`, which also preserves rich HTML in macOS/WKWebView.
- **Copy Raw Source** (secondary): Copies the exact inner HTML markup of `#content` as plain text for tools that ask for raw HTML code.

### Live Format Toggles
The toolbar shows toggle switches for formatting. Both copy buttons copy the currently rendered version of `#content`.
- **White text (dark)** (always visible, defaults **OFF**): Light mode (black text on white) is the default so pasting into email clients and docs never carries invisible white text when using WKWebView's selection-copy fallback. Toggle ON if you want white text on a dark background.
- **Tables** (auto-shown when tables exist): When ON, keeps `<table>` markup. When OFF, flattens each row into a `<ul>` item with `<strong>Header:</strong> value` pairs separated by `|`.
- **Hyperlinks** (auto-shown when links exist): When ON, keeps `<a href="...">label</a>`. When OFF, expands each link to `label (url)` (or the plain URL when the label already matches).
- **Double `<br>`** (auto-shown when paragraphs exist, defaults **OFF**): When OFF, keeps `<p>...</p>` tags. When ON, replaces paragraph boundaries with `<br><br>` for apps that strip `<p>` margins.
- **Headings** (auto-shown when headings exist): When ON, keeps `<h1>`, `<h2>`, `<h3>`. When OFF, converts headings into bold paragraphs (`<p><strong>...</strong></p>`).

### Multiple Responses (Tabs or Separate Browser Surfaces)
When the user needs replies for two or more people, topics, or problems:
- **Default (tabs in one page):** Wrap each response in its own `<section data-label="...">...</section>` directly inside `{{CONTENT}}`. The template automatically shows a numbered tab bar (`1. Tony`, `2. Beth`), hides it when there is only one response, updates the format toggles for the active tab, and copies only the active tab when clicking **Copy HTML** or **Copy Raw Source**.
- **Tab label naming rule** (omit prefixes like `"Reply to"`, `"Note to"`, or `"Email to"`):
  - **One person:** first name only (`Tony`, `Beth`).
  - **Two people:** join with `&` (`Tony & Beth`).
  - **Three or more people:** use the group name if one exists (`Family`, `Team`, `Brothers`), otherwise `First + N` (`Tony + 2`).
  - **Org or service:** short name (`Avis`, `Costco`, `HR`).
  - **Topic or option (no recipient):** 1 to 3 words (`Flight times`, `Refund request`).
  - **Duplicate labels:** add a 1-word qualifier (`Tony (short)`, `Tony (detailed)`).
- **Separate browser surfaces (when requested):** Generate one HTML file per response and invoke `scripts/open-html.sh` for each file (passing `--no-focus` on subsequent files so focus stays on the first).
- **Updating a specific tab:** Prefix your reply listing with the tab number (for example, `1. Tony`, `2. Beth`). When the user says `update response <N> with <change>` (or `update response <N>`), read the existing `/tmp/respond-with-html-*.html` file, edit only the Nth `<section>` block, leave every other `<section>` untouched, update the `Created` timestamp, and reload/reopen the file with `scripts/open-html.sh`.

## Example

Input (single response):
> /respond-with-html send Tony a quick confirmation with the hotel link and flight times

Content fragment inserted into `{{CONTENT}}`:
```html
<p>Hi Tony,</p>
<p>We're staying at <a href="https://www.google.com/maps/search/?api=1&amp;query=15300+W+Rock+Ridge+Road+New+Berlin+WI+53151">La Quinta Inn &amp; Suites by Wyndham New Berlin</a> (15300 W Rock Ridge Road, New Berlin, WI 53151).</p>
<h2>Flights (local times)</h2>
<ul>
  <li><strong>Outbound (Thu 7 Jan):</strong> QF7 SYD 2:05 PM &rarr; DFW 12:30 PM, QF3167 DFW 2:53 PM &rarr; MKE 5:10 PM</li>
  <li><strong>Return (Sun 24 Jan):</strong> QF4378 MKE 2:09 PM &rarr; DFW 5:07 PM, QF8 DFW 8:45 PM &rarr; SYD 6:55 AM (+2)</li>
</ul>
<p>See you soon,<br>Phil &amp; Ivy</p>
```

Input (multiple responses in one page):
```html
<section data-label="Tony">
  <p>Hi Tony,</p>
  <p>...</p>
</section>
<section data-label="Beth">
  <p>Hi Beth,</p>
  <p>...</p>
</section>
```

## Notes

- Escape `&`, `<`, and `>` in plain text and attribute values (`&amp;`, `&lt;`, `&gt;`).
- Do not include external CDN fonts, stylesheets, or tracking images so the file renders instantly offline and in WKWebView.
- If the user passes `--no-focus`, forward `--no-focus` to `scripts/open-html.sh`.

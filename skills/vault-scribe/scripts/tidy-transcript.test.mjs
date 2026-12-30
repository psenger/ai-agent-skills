import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT = path.join(__dirname, "tidy-transcript.mjs");
const EXAMPLE_NOTE = path.join(__dirname, "..", "examples", "transcript-example.md");

function withTempNote(content, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tidy-transcript-"));
  const filePath = path.join(dir, "note.md");
  fs.writeFileSync(filePath, content, "utf8");
  try {
    return fn(filePath);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function runScript(filePath) {
  return execFileSync(process.execPath, [SCRIPT, filePath], { encoding: "utf8" }).trim();
}

describe("tidy-transcript.mjs", () => {
  it("tidies a raw Google Meet transcript and leaves the body untouched", () => {
    const input = [
      "# Weekly Sync",
      "",
      "Body line with  two spaces.",
      "",
      "",
      "Body keeps its spacing.",
      "",
      "---",
      "",
      "## Transcript",
      "",
      "",
      "Transcript from: [Weekly Sync](https://example.com/meet)",
      "",
      "",
      "Date of material: 2026-10-14",
      "",
      "```",
      "## Weekly Sync - Transcript",
      "",
      "",
      "### 00:00:15",
      "",
      "Alice:   Hello   everyone!   ",
      "",
      "Bob: Hi Alice.",
      "",
      "### 00:01:42",
      "",
      "Alice: Let us review the roadmap.  ",
      "",
      "### Transcription ended after 01:02:17",
      "",
      "```",
      "",
    ].join("\n");

    const expected = [
      "# Weekly Sync",
      "",
      "Body line with  two spaces.",
      "",
      "",
      "Body keeps its spacing.",
      "",
      "---",
      "",
      "## Transcript",
      "",
      "Transcript from: [Weekly Sync](https://example.com/meet)",
      "",
      "Date of material: 2026-10-14",
      "",
      "```",
      "[00:00:15]",
      "Alice: Hello everyone!",
      "Bob: Hi Alice.",
      "",
      "[00:01:42]",
      "Alice: Let us review the roadmap.",
      "",
      "[Transcription ended after 01:02:17]",
      "```",
      "",
    ].join("\n");

    withTempNote(input, (filePath) => {
      const output = runScript(filePath);
      assert.match(output, /^tidied .+:\s+35 -> 26 lines$/);
      assert.equal(fs.readFileSync(filePath, "utf8"), expected);
    });
  });

  it("is idempotent and prints 'already tidy' on a second run", () => {
    const input = [
      "## Transcript",
      "",
      "```",
      "## Demo – Transcript",
      "### 00:00:05",
      "",
      "Speaker: First line.   ",
      "### 00:00:20",
      "Speaker: Second  line.",
      "```",
      "",
    ].join("\n");

    withTempNote(input, (filePath) => {
      runScript(filePath);
      const afterFirst = fs.readFileSync(filePath, "utf8");

      const secondOutput = runScript(filePath);
      const afterSecond = fs.readFileSync(filePath, "utf8");

      assert.equal(secondOutput, "already tidy");
      assert.equal(afterSecond, afterFirst);
    });
  });

  it("leaves notes without a ## Transcript section unchanged", () => {
    const input = "# Just a note\n\n\nNo transcript here.\n";

    withTempNote(input, (filePath) => {
      const output = runScript(filePath);
      assert.equal(output, "already tidy (no ## Transcript section)");
      assert.equal(fs.readFileSync(filePath, "utf8"), input);
    });
  });

  it("ignores ## Transcript headings inside a fenced code block in the body", () => {
    const input = [
      "# Documentation",
      "",
      "```markdown",
      "## Transcript",
      "",
      "### 00:00:01",
      "",
      "Example inside fence — do not modify.",
      "```",
      "",
    ].join("\n");

    withTempNote(input, (filePath) => {
      const output = runScript(filePath);
      assert.equal(output, "already tidy (no ## Transcript section)");
      assert.equal(fs.readFileSync(filePath, "utf8"), input);
    });
  });

  it("preserves spoken words and runs cleanly on transcript-example.md", () => {
    const example = fs.readFileSync(EXAMPLE_NOTE, "utf8");

    withTempNote(example, (filePath) => {
      runScript(filePath);
      const afterFirst = fs.readFileSync(filePath, "utf8");

      assert.match(afterFirst, /So idempotency — it simply means doing something twice/);
      assert.match(afterFirst, /Idempotency-Key header\. Store the key, store the response/);

      const secondOutput = runScript(filePath);
      assert.equal(secondOutput, "already tidy");
      assert.equal(fs.readFileSync(filePath, "utf8"), afterFirst);
    });
  });

  it("handles an unclosed code fence without dropping lines", () => {
    const input = [
      "## Transcript",
      "",
      "```",
      "### 00:00:10",
      "",
      "Speaker: Still here.",
      "",
    ].join("\n");

    const expected = [
      "## Transcript",
      "",
      "```",
      "[00:00:10]",
      "Speaker: Still here.",
    ].join("\n");

    withTempNote(input, (filePath) => {
      runScript(filePath);
      assert.equal(fs.readFileSync(filePath, "utf8"), expected);
    });
  });

  it("exits non-zero when called with no file path or a missing file", () => {
    const noArgs = spawnSync(process.execPath, [SCRIPT], { encoding: "utf8" });
    assert.equal(noArgs.status, 1);
    assert.match(noArgs.stderr, /Usage:/);

    const missing = spawnSync(process.execPath, [SCRIPT, "/nonexistent/file.md"], {
      encoding: "utf8",
    });
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /File not found:/);
  });
});

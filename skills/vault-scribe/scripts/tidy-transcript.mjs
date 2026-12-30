#!/usr/bin/env node
/**
 * Tidies the `## Transcript` section of a Markdown note in place.
 *
 * Inside the fenced code block:
 *   - removes blank lines, trailing spaces, and repeated spaces
 *   - drops the repeated `## <title> - Transcript` header
 *   - turns `### 00:00:15` headings into `[00:00:15]` markers with one blank line before each block
 *   - turns `### Transcription ended after 01:02:17` into `[Transcription ended after 01:02:17]`
 *
 * Outside the code fence (within `## Transcript`):
 *   - collapses runs of blank lines to a single blank line
 *
 * Idempotent: running a second time makes no changes and prints `already tidy`.
 *
 * Usage:
 *   node tidy-transcript.mjs <note.md>
 */

import fs from "node:fs";
import process from "node:process";

const TIMESTAMP_HEADING_RE = /^###\s+(\d{1,2}:\d{2}(?::\d{2})?)\s*$/;
const TIMESTAMP_MARKER_RE = /^\[\d{1,2}:\d{2}(?::\d{2})?\]$/;
const ENDED_HEADING_RE = /^###\s+(Transcription ended after\s+.+?)\s*$/i;
const ENDED_MARKER_RE = /^\[Transcription ended after\s+.+\]$/i;
const REPEATED_HEADER_RE = /^##\s+.+\s[-–—]\s+Transcript\s*$/i;
const FENCE_RE = /^```/;

function tidyTranscriptSection(lines) {
  const result = [];
  let inFence = false;
  let fenceLines = [];
  let lastOutsideWasBlank = false;

  const flushFence = () => {
    for (const line of fenceLines) {
      result.push(line);
    }
    fenceLines = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.replace(/\r$/, "");
    const trimmed = line.trim();

    if (FENCE_RE.test(trimmed)) {
      if (!inFence) {
        inFence = true;
        lastOutsideWasBlank = false;
        result.push(line.replace(/[ \t]+$/g, ""));
      } else {
        flushFence();
        inFence = false;
        result.push(trimmed);
      }
      continue;
    }

    if (inFence) {
      if (trimmed === "") {
        continue;
      }

      if (REPEATED_HEADER_RE.test(trimmed)) {
        continue;
      }

      const normalized = trimmed.replace(/[ \t]{2,}/g, " ");

      const tsMatch = normalized.match(TIMESTAMP_HEADING_RE);
      if (tsMatch) {
        if (fenceLines.length > 0) {
          fenceLines.push("");
        }
        fenceLines.push(`[${tsMatch[1]}]`);
        continue;
      }

      if (TIMESTAMP_MARKER_RE.test(normalized)) {
        if (fenceLines.length > 0) {
          fenceLines.push("");
        }
        fenceLines.push(normalized);
        continue;
      }

      const endedMatch = normalized.match(ENDED_HEADING_RE);
      if (endedMatch) {
        if (fenceLines.length > 0) {
          fenceLines.push("");
        }
        fenceLines.push(`[${endedMatch[1]}]`);
        continue;
      }

      if (ENDED_MARKER_RE.test(normalized)) {
        if (fenceLines.length > 0) {
          fenceLines.push("");
        }
        fenceLines.push(normalized);
        continue;
      }

      fenceLines.push(normalized);
    } else {
      if (trimmed === "") {
        if (!lastOutsideWasBlank) {
          result.push("");
          lastOutsideWasBlank = true;
        }
      } else {
        result.push(line);
        lastOutsideWasBlank = false;
      }
    }
  }

  // Handle unclosed fence gracefully.
  if (inFence) {
    flushFence();
  }

  return result;
}

function findTranscriptBounds(lines) {
  let inFence = false;
  let start = -1;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].replace(/\r$/, "").trim();
    if (FENCE_RE.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) {
      continue;
    }
    if (start === -1) {
      if (/^##\s+Transcript\s*$/.test(trimmed)) {
        start = i;
      }
    } else if (/^##\s+/.test(trimmed)) {
      return { start, end: i };
    }
  }

  if (start !== -1) {
    return { start, end: lines.length };
  }
  return null;
}

function main() {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error("Usage: node tidy-transcript.mjs <note.md>");
    process.exit(1);
  }

  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const original = fs.readFileSync(filePath, "utf8");
  const lines = original.split("\n");
  const bounds = findTranscriptBounds(lines);

  if (!bounds) {
    console.log("already tidy (no ## Transcript section)");
    return;
  }

  const before = lines.slice(0, bounds.start);
  const section = lines.slice(bounds.start, bounds.end);
  const after = lines.slice(bounds.end);

  const tidiedSection = tidyTranscriptSection(section);
  const updated = [...before, ...tidiedSection, ...after].join("\n");

  if (updated === original) {
    console.log("already tidy");
    return;
  }

  fs.writeFileSync(filePath, updated, "utf8");
  const oldLines = lines.length;
  const newLines = updated.split("\n").length;
  console.log(`tidied ${filePath}: ${oldLines} -> ${newLines} lines`);
}

main();

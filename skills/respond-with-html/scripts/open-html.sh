#!/usr/bin/env bash
set -euo pipefail

FOCUS="true"
INPUT=""

for arg in "$@"; do
  case "$arg" in
    --no-focus)
      FOCUS="false"
      ;;
    --help|-h)
      echo "Usage: $(basename "$0") [--no-focus] <path-to-html-file>"
      exit 0
      ;;
    *)
      INPUT="$arg"
      ;;
  esac
done

if [[ -z "$INPUT" ]]; then
  echo "Error: missing HTML file path." >&2
  echo "Usage: $(basename "$0") [--no-focus] <path-to-html-file>" >&2
  exit 1
fi

if [[ ! -f "$INPUT" ]]; then
  echo "Error: file not found: $INPUT" >&2
  exit 1
fi

# Resolve absolute path and build a valid file:// URL.
ABS_PATH="$(cd "$(dirname "$INPUT")" && pwd)/$(basename "$INPUT")"
FILE_URL="$(python3 -c 'import pathlib, sys; print(pathlib.Path(sys.argv[1]).as_uri())' "$ABS_PATH")"

play_chime() {
  if command -v afplay >/dev/null 2>&1 && [[ -f /System/Library/Sounds/Pop.aiff ]]; then
    afplay /System/Library/Sounds/Pop.aiff >/dev/null 2>&1 &
  fi
}

find_existing_surface() {
  cmux tree --all --json 2>/dev/null | python3 -c '
import json, sys, urllib.parse
target = urllib.parse.unquote(sys.argv[1])
try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)
for win in data.get("windows", []) or []:
    for ws in win.get("workspaces", []) or []:
        for pane in ws.get("panes", []) or []:
            for surf in pane.get("surfaces", []) or []:
                if surf.get("type") == "browser":
                    url = urllib.parse.unquote(surf.get("url") or "")
                    if url == target:
                        print(surf.get("ref") or "")
                        sys.exit(0)
' "$FILE_URL"
}

# Prefer reusing an existing cmux browser surface for this file before opening a new one.
if command -v cmux >/dev/null 2>&1 && cmux identify --json >/dev/null 2>&1; then
  EXISTING_SURFACE="$(find_existing_surface || true)"
  if [[ -n "$EXISTING_SURFACE" ]]; then
    if cmux browser --surface "$EXISTING_SURFACE" reload >/dev/null 2>&1; then
      play_chime
      echo "Reloaded in existing cmux browser ($EXISTING_SURFACE): $ABS_PATH"
      exit 0
    fi
  fi

  if cmux browser open "$FILE_URL" --focus "$FOCUS" >/dev/null 2>&1; then
    play_chime
    echo "Opened in cmux browser: $ABS_PATH"
    exit 0
  fi
fi

# Fall back to the OS default browser.
if command -v open >/dev/null 2>&1; then
  open "$ABS_PATH"
  play_chime
  echo "Opened in default browser (macOS): $ABS_PATH"
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$ABS_PATH" >/dev/null 2>&1 &
  echo "Opened in default browser (Linux): $ABS_PATH"
else
  echo "No browser launcher found. Open this file manually: $FILE_URL" >&2
  exit 1
fi

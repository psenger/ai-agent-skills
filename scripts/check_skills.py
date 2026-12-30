#!/usr/bin/env python3
"""Validate repo JSON, Markdown links, Python syntax, and basic skill security rules."""

import json
import py_compile
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

LINK_RE = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
CODE_FENCE_RE = re.compile(r"```.*?```", re.DOTALL)
INLINE_CODE_RE = re.compile(r"`[^`\n]+`")
TMP_PY_HEREDOC_RE = re.compile(r"cat\s+>\s*/tmp/[^\s]+\.py\s*<<")
PIPE_TO_SH_RE = re.compile(r"\b(curl|wget)\b[^\n|]*\|\s*(sudo\s+)?(sh|bash|zsh)\b")


def check_json_files() -> list[str]:
    errors: list[str] = []
    targets = [ROOT / ".claude-plugin" / "marketplace.json"]
    targets.extend(sorted(ROOT.glob("skills/*/.workspace/evals/evals.json")))
    for path in targets:
        if not path.exists():
            errors.append(f"Missing required JSON file: {path.relative_to(ROOT)}")
            continue
        try:
            json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid JSON in {path.relative_to(ROOT)}: {exc}")
    return errors


def check_python_syntax() -> list[str]:
    errors: list[str] = []
    for path in sorted(ROOT.glob("skills/**/*.py")):
        if "/.workspace/" in path.as_posix():
            continue
        try:
            py_compile.compile(str(path), doraise=True)
        except py_compile.PyCompileError as exc:
            errors.append(f"Python syntax error in {path.relative_to(ROOT)}: {exc}")
    return errors


def check_relative_links() -> list[str]:
    errors: list[str] = []
    md_files: list[Path] = []
    for rel in ("README.md", "CONTRIBUTING.md", "SECURITY.md", "CHANGELOG.md"):
        p = ROOT / rel
        if p.exists():
            md_files.append(p)
    md_files.extend(sorted(ROOT.glob("docs/**/*.md")))
    md_files.extend(sorted(ROOT.glob("skills/*/SKILL.md")))
    md_files.extend(sorted(ROOT.glob("skills/*/README.md")))

    for path in md_files:
        text = path.read_text(encoding="utf-8")
        # Strip fenced and inline code so regex/example snippets aren't treated as links.
        stripped = INLINE_CODE_RE.sub("", CODE_FENCE_RE.sub("", text))
        for raw_target in LINK_RE.findall(stripped):
            target = raw_target.strip().split()[0].strip("<>")
            if (
                not target
                or target.startswith(("#", "http://", "https://", "mailto:", "file://"))
                or "{" in target
                or "<" in target
            ):
                continue
            target_path = target.split("#", 1)[0]
            if not target_path:
                continue
            resolved = (path.parent / target_path).resolve()
            if not resolved.exists():
                errors.append(
                    f"Broken relative link in {path.relative_to(ROOT)}: {raw_target}"
                )
    return errors


def check_skill_security_patterns() -> list[str]:
    errors: list[str] = []
    for path in sorted(ROOT.glob("skills/**/*.md")):
        if "/.workspace/" in path.as_posix():
            continue
        text = path.read_text(encoding="utf-8")
        rel = path.relative_to(ROOT)
        if TMP_PY_HEREDOC_RE.search(text):
            errors.append(
                f"Dynamic Python heredoc to /tmp in {rel}: bundle under scripts/ instead"
            )
        if PIPE_TO_SH_RE.search(text):
            errors.append(
                f"Unverified pipe-to-shell pattern in {rel}: download, pin, and review first"
            )
    return errors


def main() -> int:
    checks = [
        ("JSON validation", check_json_files),
        ("Python syntax", check_python_syntax),
        ("Relative Markdown links", check_relative_links),
        ("Skill security patterns", check_skill_security_patterns),
    ]
    all_errors: list[str] = []
    for name, fn in checks:
        errs = fn()
        if errs:
            print(f"[FAIL] {name}")
            for e in errs:
                print(f"  - {e}")
            all_errors.extend(errs)
        else:
            print(f"[OK]   {name}")
    return 1 if all_errors else 0


if __name__ == "__main__":
    sys.exit(main())

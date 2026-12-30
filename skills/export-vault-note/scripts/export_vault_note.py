#!/usr/bin/env python3
"""Export a single Obsidian vault note and its linked images to zip or tar.gz.

Usage:
    python3 export_vault_note.py <vault_root> <note_rel_path> [zip|tar] [output_dir]
"""

import os
import re
import sys
import tarfile
import zipfile
from pathlib import Path

GLOB_CHARS = set("*?[]")


def is_within(path: Path, root: Path) -> bool:
    """Return True if resolved path is strictly inside or equal to root."""
    try:
        path.resolve().relative_to(root.resolve())
        return True
    except ValueError:
        return False


def find_vault_wide(vault_root: Path, name: str) -> Path | None:
    """Find a file matching an exact basename inside vault_root without globbing."""
    if not name or any(ch in GLOB_CHARS for ch in name) or "/" in name or "\\" in name:
        return None
    for dirpath, _, filenames in os.walk(vault_root):
        if name in filenames:
            candidate = (Path(dirpath) / name).resolve()
            if is_within(candidate, vault_root):
                return candidate
    return None


def collect_images(vault_root: Path, note_path: Path) -> tuple[list[tuple[Path, str]], list[str]]:
    """Collect valid vault-internal images linked from note_path."""
    content = note_path.read_text(encoding="utf-8")
    note_dir = note_path.parent
    images: list[tuple[Path, str]] = []
    warnings: list[str] = []
    seen: set[str] = set()

    wiki = re.findall(r"!\[\[([^\]|#]+)", content)
    inline = re.findall(r"!\[[^\]]*\]\(([^)#\s]+)", content)

    for ref in wiki + inline:
        ref = ref.strip()
        if not ref or ref in seen:
            continue
        seen.add(ref)

        if re.match(r"https?://", ref, re.IGNORECASE):
            warnings.append(f"Skipping external image: {ref}")
            continue

        abs_path: Path | None = None
        if "/" in ref or "\\" in ref:
            if Path(ref).is_absolute():
                warnings.append(f"Warning: absolute image path skipped: {ref}")
                continue
            for candidate in (vault_root / ref, note_dir / ref):
                resolved = candidate.resolve()
                if resolved.is_file():
                    abs_path = resolved
                    break
        else:
            found = find_vault_wide(vault_root, ref)
            if found:
                abs_path = found
                vault_rel_found = abs_path.relative_to(vault_root).as_posix()
                print(f"Resolved bare link '{ref}' -> {vault_rel_found}")

        if abs_path is None:
            warnings.append(f"Warning: image not found, skipping: {ref}")
            continue

        if not is_within(abs_path, vault_root):
            warnings.append(f"Warning: image outside vault, skipping: {ref}")
            continue

        vault_rel = abs_path.relative_to(vault_root).as_posix()
        images.append((abs_path, vault_rel))

    return images, warnings


def main() -> None:
    if len(sys.argv) < 3:
        print(
            f"Usage: {sys.argv[0]} <vault_root> <note_rel_path> [zip|tar] [output_dir]",
            file=sys.stderr,
        )
        sys.exit(1)

    vault_root = Path(sys.argv[1]).resolve()
    note_rel = sys.argv[2]
    fmt = sys.argv[3] if len(sys.argv) > 3 else "zip"
    output_dir = Path(sys.argv[4]).resolve() if len(sys.argv) > 4 else vault_root.parent

    if fmt not in ("zip", "tar"):
        print(f"Error: format must be 'zip' or 'tar', got '{fmt}'", file=sys.stderr)
        sys.exit(1)

    if not vault_root.is_dir():
        print(f"Error: vault root not found: {vault_root}", file=sys.stderr)
        sys.exit(1)

    if Path(note_rel).is_absolute():
        print(f"Error: note path must be vault-relative: {note_rel}", file=sys.stderr)
        sys.exit(1)

    note_path = (vault_root / note_rel).resolve()
    if not is_within(note_path, vault_root):
        print(f"Error: note path escapes vault root: {note_rel}", file=sys.stderr)
        sys.exit(1)

    if not note_path.is_file():
        print(f"Error: note not found: {note_path}", file=sys.stderr)
        sys.exit(1)

    safe_note_rel = note_path.relative_to(vault_root).as_posix()

    output_dir.mkdir(parents=True, exist_ok=True)

    images, warnings = collect_images(vault_root, note_path)
    stem = note_path.stem

    if fmt == "tar":
        archive_path = output_dir / f"{stem}.tar.gz"
        with tarfile.open(archive_path, "w:gz") as tar:
            tar.add(note_path, arcname=safe_note_rel)
            for abs_path, vault_rel in images:
                tar.add(abs_path, arcname=vault_rel)
    else:
        archive_path = output_dir / f"{stem}.zip"
        with zipfile.ZipFile(archive_path, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.write(note_path, safe_note_rel)
            for abs_path, vault_rel in images:
                zf.write(abs_path, vault_rel)

    print(f"Archive: {archive_path}")
    print(f"Note: {safe_note_rel}")
    for _, vault_rel in images:
        print(f"Image: {vault_rel}")
    for w in warnings:
        print(w)


if __name__ == "__main__":
    main()

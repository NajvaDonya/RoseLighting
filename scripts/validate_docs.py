#!/usr/bin/env python3
"""Validate bilingual V01-V100 documentation and relative Markdown links."""

import re
import sys
from pathlib import Path

try:
    from urllib.parse import unquote
except ImportError:
    from urllib import unquote  # type: ignore

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
ID_RE = re.compile(r"\b[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+-\d{2,3}\b")
LINK_RE = re.compile(r"(?<!!)\[[^\]]+\]\(([^)]+)\)")
FRONT_ID_RE = re.compile(r"(?m)^(?:id|version):\s*(V\d{2,3})\s*$")


def version_files(locale, errors):
    found = {}
    folder = DOCS / locale
    if not folder.is_dir():
        return found
    for path in folder.glob("V*.md"):
        match = re.match(r"^V(\d{2,3})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$", path.name)
        if match:
            number = int(match.group(1))
            if number in found:
                errors.append(
                    "duplicate V%02d in docs/%s: %s, %s"
                    % (number, locale, found[number].name, path.name)
                )
            found[number] = path
    return found


def check_pairs(errors):
    en = version_files("en", errors)
    fa = version_files("fa", errors)
    checked = []
    for number in range(1, 101):
        left = en.get(number)
        right = fa.get(number)
        if left is None:
            errors.append("missing docs/en/V%02d-*.md" % number)
        if right is None:
            errors.append("missing docs/fa/V%02d-*.md" % number)
        if left is None or right is None:
            continue
        checked.extend([left, right])
        if left.name != right.name:
            errors.append(
                "filename mismatch for V%02d: %s != %s" % (number, left.name, right.name)
            )
        left_text = left.read_text(encoding="utf-8")
        right_text = right.read_text(encoding="utf-8")
        expected = "V%02d" % number if number < 100 else "V100"
        for path, text in ((left, left_text), (right, right_text)):
            match = FRONT_ID_RE.search(text)
            if not match or match.group(1) != expected:
                errors.append(
                    "%s: frontmatter id must be %s"
                    % (path.relative_to(ROOT).as_posix(), expected)
                )
        left_ids = set(ID_RE.findall(left_text))
        right_ids = set(ID_RE.findall(right_text))
        if left_ids != right_ids:
            errors.append(
                "%s: requirement/acceptance ID mismatch (en-only=%s, fa-only=%s)"
                % (
                    expected,
                    sorted(left_ids - right_ids),
                    sorted(right_ids - left_ids),
                )
            )
    return checked


def check_links(paths, errors):
    for path in paths:
        text = path.read_text(encoding="utf-8")
        for raw in LINK_RE.findall(text):
            target = raw.strip().split(None, 1)[0].strip("<>")
            if not target or target.startswith(("#", "http://", "https://", "mailto:")):
                continue
            target = unquote(target.split("#", 1)[0].split("?", 1)[0])
            resolved = (path.parent / target).resolve()
            try:
                resolved.relative_to(ROOT.resolve())
            except ValueError:
                errors.append(
                    "%s: link escapes repository: %s"
                    % (path.relative_to(ROOT).as_posix(), raw)
                )
                continue
            if not resolved.exists():
                errors.append(
                    "%s: broken local link: %s"
                    % (path.relative_to(ROOT).as_posix(), raw)
                )


def main():
    errors = []
    paired = check_pairs(errors)
    all_docs = list(DOCS.rglob("*.md")) if DOCS.is_dir() else []
    check_links(sorted(set(paired + all_docs)), errors)
    if errors:
        print("documentation validation failed (%d issue(s)):" % len(errors))
        for error in errors:
            print("- %s" % error)
        return 1
    print(
        "documentation validation passed: 100 mirrored locale pairs and local links"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())

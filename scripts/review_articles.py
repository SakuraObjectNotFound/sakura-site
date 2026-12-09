#!/usr/bin/env python3
"""Collect review metrics for English and Chinese posts.

Usage: python -I scripts/review_articles.py
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOG = ROOT / "src" / "content" / "blog"
BLOG_ZH = ROOT / "src" / "content" / "blog-zh"


def parse(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", text, re.S)
    if not match:
        return {"error": "no frontmatter", "path": path}
    front, body = match.group(1), match.group(2)
    data = {}
    for key in ("title", "description", "summaryZh", "pubDate", "featured", "draft"):
        m = re.search(rf'^{key}:\s*"?(.*?)"?\s*$', front, re.M)
        if m:
            data[key] = m.group(1)
    return {
        "path": path,
        "front": data,
        "body": body,
        "headings": re.findall(r"^#{2,3}\s+(.+)$", body, re.M),
        "code_blocks": re.findall(
            r"^```([a-zA-Z0-9_-]*)\s*\n(.*?)^```\s*$", body, re.M | re.S
        ),
        "links": re.findall(r"\]\((/[^)]+)\)", body),
        "words": len(re.findall(r"[A-Za-z0-9_]+", body)),
        "chars": len(re.sub(r"\s", "", body)),
    }


def runnable_code(item: dict) -> list[tuple[str, str]]:
    return [block for block in item["code_blocks"] if block[0] != "text"]


def main() -> None:
    en = {p.stem: parse(p) for p in sorted(BLOG.glob("*.md"))}
    zh = {p.stem: parse(p) for p in sorted(BLOG_ZH.glob("*.md"))}

    print("| Lang | Slug | Title chars | Desc chars | Words/Chars | H2/H3 | Code | Internal links | summaryZh |")
    print("|---|---|---:|---:|---:|---:|---:|---:|---|")
    for lang, items in (("EN", en), ("ZH", zh)):
        for slug, item in items.items():
            if "error" in item:
                print(f"| {lang} | {slug} | ERROR | | | | | | |")
                continue
            front = item["front"]
            print(
                f"| {lang} | {slug} | {len(front.get('title',''))} | "
                f"{len(front.get('description',''))} | "
                f"{item['words']}/{item['chars']} | "
                f"{len(item['headings'])} | {len(item['code_blocks'])} | "
                f"{len(item['links'])} | {'yes' if front.get('summaryZh') else 'no'} |"
            )

    print("\n## Pair checks\n")
    print("Runnable code blocks exclude `text` diagrams (those are localized on purpose).\n")
    for slug in sorted(set(en) & set(zh)):
        a, b = en[slug], zh[slug]
        same_code = runnable_code(a) == runnable_code(b)
        print(f"- `{slug}`: runnable_code_same={same_code}, en_links={len(a['links'])}, zh_links={len(b['links'])}")
        if not same_code:
            print("  - runnable code blocks differ")
        if not a["front"].get("summaryZh"):
            print("  - EN missing summaryZh")

    missing = set(en) ^ set(zh)
    if missing:
        print("\n## Unpaired slugs\n")
        for slug in sorted(missing):
            print(f"- {slug}")

    layout_en = (ROOT / "src/layouts/PostLayout.astro").read_text(encoding="utf-8")
    layout_zh = (ROOT / "src/layouts/PostLayoutZh.astro").read_text(encoding="utf-8")
    print("\n## Cross-links\n")
    print(f"- EN -> ZH in PostLayout: {'/zh/blog/' in layout_en}")
    print(f"- ZH -> EN in PostLayoutZh: {'/blog/' in layout_zh}")


if __name__ == "__main__":
    main()

---
title: "docling-core 2.85.0 · doclang in the dependency manifest"
description: "Compare the docling-core manifests for 2.84.0 and 2.85.0 to see how doclang affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/docling-core/2.85.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 docling-core 2.84.0 与 2.85.0 的发行元数据，检查 doclang 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.84.0 with 2.85.0

Find `doclang` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.84.0 and 2.85.0. A dependency can also arrive through another package.

| Release | Declaration for doclang |
|---|---|
| 2.84.0 | not listed directly |
| 2.85.0 | `<0.8,>=0.7` |

## Inspect both wheels

The comparison uses `docling_core-2.84.0-py3-none-any.whl` and `docling_core-2.85.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.84.0-py3-none-any.whl"
python inspect_ai_wheel.py "docling_core-2.85.0-py3-none-any.whl"
```

[PyPI · 2.84.0 · 2026-06-23](https://pypi.org/project/docling-core/2.84.0/#files) · [PyPI · 2.85.0 · 2026-06-25](https://pypi.org/project/docling-core/2.85.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would place the project lock entry for doclang beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `doclang`? What version would the resolver pick after the upgrade?

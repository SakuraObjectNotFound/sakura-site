---
title: "pymupdf4llm 2.0 · psutil in the dependency manifest"
description: "Compare the pymupdf4llm manifests for 1.28.2 and 2.0 to see how psutil affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-19", "source": "https://pypi.org/project/pymupdf4llm/2.0/#files", "publisher": "pymupdf4llm · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 pymupdf4llm 1.28.2 与 2.0 的发行元数据，检查 psutil 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.28.2 with 2.0

Find `psutil` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.28.2 and 2.0. A dependency can also arrive through another package.

| Release | Declaration for psutil |
|---|---|
| 1.28.2 | any version |
| 2.0 | not listed directly |

## Inspect both wheels

The comparison uses `pymupdf4llm-1.28.2-py3-none-any.whl` and `pymupdf4llm-2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymupdf4llm-1.28.2-py3-none-any.whl"
python inspect_ai_wheel.py "pymupdf4llm-2.0-py3-none-any.whl"
```

[PyPI · 1.28.2 · 2026-08-06](https://pypi.org/project/pymupdf4llm/1.28.2/#files) · [PyPI · 2.0 · 2026-10-19](https://pypi.org/project/pymupdf4llm/2.0/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for psutil beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `psutil`? What version would the resolver pick after the upgrade?

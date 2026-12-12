---
title: "txtai 9.13.0 · tqdm in the dependency manifest"
description: "Compare the txtai manifests for 9.12.0 and 9.13.0 to see how tqdm affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/txtai/9.13.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 txtai 9.12.0 与 9.13.0 的发行元数据，检查 tqdm 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 9.12.0 with 9.13.0

Find `tqdm` in the lockfile for your deployed application. Compare the pinned version with the declarations for 9.12.0 and 9.13.0. A dependency can also arrive through another package.

| Release | Declaration for tqdm |
|---|---|
| 9.12.0 | not listed directly |
| 9.13.0 | `>=4.66.3` |

## Inspect both wheels

The comparison uses `txtai-9.12.0-py3-none-any.whl` and `txtai-9.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "txtai-9.12.0-py3-none-any.whl"
python inspect_ai_wheel.py "txtai-9.13.0-py3-none-any.whl"
```

[PyPI · 9.12.0 · 2026-07-30](https://pypi.org/project/txtai/9.12.0/#files) · [PyPI · 9.13.0 · 2026-08-27](https://pypi.org/project/txtai/9.13.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for tqdm beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `tqdm`? What version would the resolver pick after the upgrade?

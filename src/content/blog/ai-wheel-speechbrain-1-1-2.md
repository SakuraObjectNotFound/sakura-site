---
title: "speechbrain 1.1.2 · torch in the dependency manifest"
description: "Compare the speechbrain manifests for 1.1.1 and 1.1.2 to see how torch affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-14", "source": "https://pypi.org/project/speechbrain/1.1.2/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 speechbrain 1.1.1 与 1.1.2 的发行元数据，检查 torch 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.1.1 with 1.1.2

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.1 and 1.1.2. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 1.1.1 | `>=2.1.0` |
| 1.1.2 | `>=2.7.1` |

## Inspect both wheels

The comparison uses `speechbrain-1.1.1-py3-none-any.whl` and `speechbrain-1.1.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "speechbrain-1.1.1-py3-none-any.whl"
python inspect_ai_wheel.py "speechbrain-1.1.2-py3-none-any.whl"
```

[PyPI · 1.1.1 · 2026-08-27](https://pypi.org/project/speechbrain/1.1.1/#files) · [PyPI · 1.1.2 · 2026-10-14](https://pypi.org/project/speechbrain/1.1.2/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for torch beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `torch`? What version would the resolver pick after the upgrade?

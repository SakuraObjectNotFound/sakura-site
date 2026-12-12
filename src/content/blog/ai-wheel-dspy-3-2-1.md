---
title: "dspy 3.2.1 · litellm in the dependency manifest"
description: "Compare the dspy manifests for 3.2.0 and 3.2.1 to see how litellm affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-05", "source": "https://pypi.org/project/dspy/3.2.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 3.2.0 与 3.2.1 的发行元数据，检查 litellm 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 3.2.0 with 3.2.1

Find `litellm` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.2.0 and 3.2.1. A dependency can also arrive through another package.

| Release | Declaration for litellm |
|---|---|
| 3.2.0 | `<=1.82.6,>=1.64.0` |
| 3.2.1 | `>=1.64.0` |

## Inspect both wheels

The comparison uses `dspy-3.2.0-py3-none-any.whl` and `dspy-3.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "dspy-3.2.1-py3-none-any.whl"
```

[PyPI · 3.2.0 · 2026-04-21](https://pypi.org/project/dspy/3.2.0/#files) · [PyPI · 3.2.1 · 2026-05-05](https://pypi.org/project/dspy/3.2.1/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would place the project lock entry for litellm beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `litellm`? What version would the resolver pick after the upgrade?

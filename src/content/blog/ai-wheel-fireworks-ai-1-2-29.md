---
title: "fireworks-ai 1.2.29 · certifi in the dependency manifest"
description: "Compare the fireworks-ai manifests for 1.2.28 and 1.2.29 to see how certifi affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/fireworks-ai/1.2.29/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 fireworks-ai 1.2.28 与 1.2.29 的发行元数据，检查 certifi 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for certifi |
|---|---|
| 1.2.28 | not listed directly |
| 1.2.29 | `>=2026.10.19` |

## How to check the evidence

The comparison uses `fireworks_ai-1.2.28-py3-none-any.whl` and `fireworks_ai-1.2.29-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.28-py3-none-any.whl"
python inspect_ai_wheel.py "fireworks_ai-1.2.29-py3-none-any.whl"
```

[PyPI · 1.2.28 · 2026-10-20](https://pypi.org/project/fireworks-ai/1.2.28/#files) · [PyPI · 1.2.29 · 2026-10-21](https://pypi.org/project/fireworks-ai/1.2.29/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for certifi beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to certifi before release?

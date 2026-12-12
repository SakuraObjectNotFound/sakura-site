---
title: "groq 1.1.0 · the Python installation requirement"
description: "Compare the groq manifests for 1.0.0 and 1.1.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-08", "source": "https://pypi.org/project/groq/1.1.0/#files", "publisher": "groq · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 groq 1.0.0 与 1.1.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.0.0 with 1.1.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.0.0 | `>=3.9` |
| 1.1.0 | `>=3.10` |

## Inspect both wheels

The comparison uses `groq-1.0.0-py3-none-any.whl` and `groq-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "groq-1.0.0-py3-none-any.whl"
python inspect_ai_wheel.py "groq-1.1.0-py3-none-any.whl"
```

[PyPI · 1.0.0 · 2025-12-17](https://pypi.org/project/groq/1.0.0/#files) · [PyPI · 1.1.0 · 2026-03-08](https://pypi.org/project/groq/1.1.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

---
title: "langgraph 1.3.0 · the Python installation requirement"
description: "Compare the langgraph manifests for 1.2.25 and 1.3.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://pypi.org/project/langgraph/1.3.0/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 1.2.25 与 1.3.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.2.25 with 1.3.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.2.25 | `>=3.10` |
| 1.3.0 | `>=3.11` |

## Inspect both wheels

The comparison uses `langgraph-1.2.25-py3-none-any.whl` and `langgraph-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph-1.2.25-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph-1.3.0-py3-none-any.whl"
```

[PyPI · 1.2.25 · 2026-12-01](https://pypi.org/project/langgraph/1.2.25/#files) · [PyPI · 1.3.0 · 2026-12-08](https://pypi.org/project/langgraph/1.3.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

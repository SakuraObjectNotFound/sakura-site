---
title: "langchain 1.2.11 · the Python installation requirement"
description: "Compare the langchain manifests for 0.3.28 and 1.2.11 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-10", "source": "https://pypi.org/project/langchain/1.2.11/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain 0.3.28 与 1.2.11 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.3.28 with 1.2.11

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.3.28 | `<4.0.0,>=3.9.0` |
| 1.2.11 | `<4.0.0,>=3.10.0` |

## Inspect both wheels

The comparison uses `langchain-0.3.28-py3-none-any.whl` and `langchain-1.2.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain-0.3.28-py3-none-any.whl"
python inspect_ai_wheel.py "langchain-1.2.11-py3-none-any.whl"
```

[PyPI · 0.3.28 · 2026-03-06](https://pypi.org/project/langchain/0.3.28/#files) · [PyPI · 1.2.11 · 2026-03-10](https://pypi.org/project/langchain/1.2.11/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

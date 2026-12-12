---
title: "giskard 3.0.0 · the Python installation requirement"
description: "Compare the giskard manifests for 2.19.2 and 3.0.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/giskard/3.0.0/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 giskard 2.19.2 与 3.0.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.19.2 with 3.0.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 2.19.2 | `<3.13,>=3.9` |
| 3.0.0 | `>=3.12` |

## Inspect both wheels

The comparison uses `giskard-2.19.2-py3-none-any.whl` and `giskard-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "giskard-2.19.2-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-3.0.0-py3-none-any.whl"
```

[PyPI · 2.19.2 · 2026-07-06](https://pypi.org/project/giskard/2.19.2/#files) · [PyPI · 3.0.0 · 2026-08-26](https://pypi.org/project/giskard/3.0.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

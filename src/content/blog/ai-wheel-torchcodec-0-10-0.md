---
title: "torchcodec 0.10.0 · the Python installation requirement"
description: "Compare the torchcodec manifests for 0.9.1 and 0.10.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-22", "source": "https://pypi.org/project/torchcodec/0.10.0/#files", "publisher": "torchcodec · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torchcodec 0.9.1 与 0.10.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.9.1 with 0.10.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.9.1 | `>=3.8` |
| 0.10.0 | `>=3.10` |

## Inspect both wheels

The comparison uses `torchcodec-0.9.1-cp310-cp310-manylinux_2_28_x86_64.whl` and `torchcodec-0.10.0-cp310-cp310-manylinux_2_28_x86_64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "torchcodec-0.9.1-cp310-cp310-manylinux_2_28_x86_64.whl"
python inspect_ai_wheel.py "torchcodec-0.10.0-cp310-cp310-manylinux_2_28_x86_64.whl"
```

[PyPI · 0.9.1 · 2025-12-10](https://pypi.org/project/torchcodec/0.9.1/#files) · [PyPI · 0.10.0 · 2026-01-22](https://pypi.org/project/torchcodec/0.10.0/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

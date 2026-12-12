---
title: "orbax-checkpoint 0.11.40 · the Python installation requirement"
description: "Compare the orbax-checkpoint manifests for 0.11.39 and 0.11.40 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/orbax-checkpoint/0.11.40/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 orbax-checkpoint 0.11.39 与 0.11.40 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.11.39 with 0.11.40

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.11.39 | `>=3.10` |
| 0.11.40 | `>=3.11` |

## Inspect both wheels

The comparison uses `orbax_checkpoint-0.11.39-py3-none-any.whl` and `orbax_checkpoint-0.11.40-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.11.39-py3-none-any.whl"
python inspect_ai_wheel.py "orbax_checkpoint-0.11.40-py3-none-any.whl"
```

[PyPI · 0.11.39 · 2026-05-06](https://pypi.org/project/orbax-checkpoint/0.11.39/#files) · [PyPI · 0.11.40 · 2026-05-19](https://pypi.org/project/orbax-checkpoint/0.11.40/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

---
title: "unsloth-zoo 2026.3.1 · the Python installation requirement"
description: "Compare the unsloth-zoo manifests for 2026.2.1 and 2026.3.1 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-03", "source": "https://pypi.org/project/unsloth-zoo/2026.3.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 2026.2.1 与 2026.3.1 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2026.2.1 with 2026.3.1

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 2026.2.1 | `<3.14,>=3.9` |
| 2026.3.1 | `<3.15,>=3.9` |

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.2.1-py3-none-any.whl` and `unsloth_zoo-2026.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl"
python inspect_ai_wheel.py "unsloth_zoo-2026.3.1-py3-none-any.whl"
```

[PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files) · [PyPI · 2026.3.1 · 2026-03-03](https://pypi.org/project/unsloth-zoo/2026.3.1/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

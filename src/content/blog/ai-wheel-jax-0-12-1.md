---
title: "jax 0.12.1 · jaxlib in the dependency manifest"
description: "Compare the jax manifests for 0.12.0 and 0.12.1 to see how jaxlib affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-18", "source": "https://pypi.org/project/jax/0.12.1/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 jax 0.12.0 与 0.12.1 的发行元数据，检查 jaxlib 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for jaxlib |
|---|---|
| 0.12.0 | `<=0.12.0,>=0.11.2` |
| 0.12.1 | `<=0.12.1,>=0.12.1` |

## How to check the evidence

The comparison uses `jax-0.12.0-py3-none-any.whl` and `jax-0.12.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "jax-0.12.0-py3-none-any.whl"
python inspect_ai_wheel.py "jax-0.12.1-py3-none-any.whl"
```

[PyPI · 0.12.0 · 2026-10-19](https://pypi.org/project/jax/0.12.0/#files) · [PyPI · 0.12.1 · 2026-11-18](https://pypi.org/project/jax/0.12.1/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would place the project lock entry for jaxlib beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to jaxlib before release?

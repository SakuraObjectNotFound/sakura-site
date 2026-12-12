---
title: "jax 0.11.1 · jaxlib in the dependency manifest"
description: "Compare the jax manifests for 0.11.0 and 0.11.1 to see how jaxlib affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-17", "source": "https://pypi.org/project/jax/0.11.1/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 jax 0.11.0 与 0.11.1 的发行元数据，检查 jaxlib 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.11.0 with 0.11.1

Find `jaxlib` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.11.0 and 0.11.1. A dependency can also arrive through another package.

| Release | Declaration for jaxlib |
|---|---|
| 0.11.0 | `<=0.11.0,>=0.11.0` |
| 0.11.1 | `<=0.11.1,>=0.11.1` |

## Inspect both wheels

The comparison uses `jax-0.11.0-py3-none-any.whl` and `jax-0.11.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "jax-0.11.0-py3-none-any.whl"
python inspect_ai_wheel.py "jax-0.11.1-py3-none-any.whl"
```

[PyPI · 0.11.0 · 2026-07-16](https://pypi.org/project/jax/0.11.0/#files) · [PyPI · 0.11.1 · 2026-08-17](https://pypi.org/project/jax/0.11.1/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for jaxlib beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `jaxlib`? What version would the resolver pick after the upgrade?

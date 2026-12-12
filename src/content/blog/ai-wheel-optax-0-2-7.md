---
title: "optax 0.2.7 · chex in the dependency manifest"
description: "Compare the optax manifests for 0.2.6 and 0.2.7 to see how chex affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-05", "source": "https://pypi.org/project/optax/0.2.7/#files", "publisher": "optax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optax 0.2.6 与 0.2.7 的发行元数据，检查 chex 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.2.6 with 0.2.7

Find `chex` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.2.6 and 0.2.7. A dependency can also arrive through another package.

| Release | Declaration for chex |
|---|---|
| 0.2.6 | `>=0.1.87` |
| 0.2.7 | not listed directly |

## Inspect both wheels

The comparison uses `optax-0.2.6-py3-none-any.whl` and `optax-0.2.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optax-0.2.6-py3-none-any.whl"
python inspect_ai_wheel.py "optax-0.2.7-py3-none-any.whl"
```

[PyPI · 0.2.6 · 2025-09-15](https://pypi.org/project/optax/0.2.6/#files) · [PyPI · 0.2.7 · 2026-02-05](https://pypi.org/project/optax/0.2.7/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would place the project lock entry for chex beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `chex`? What version would the resolver pick after the upgrade?

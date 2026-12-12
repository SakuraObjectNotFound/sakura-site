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

```shell
python inspect_ai_wheel.py "optax-0.2.6-py3-none-any.whl"
python inspect_ai_wheel.py "optax-0.2.7-py3-none-any.whl"
```

[PyPI · 0.2.6 · 2025-09-15](https://pypi.org/project/optax/0.2.6/#files) · [PyPI · 0.2.7 · 2026-02-05](https://pypi.org/project/optax/0.2.7/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`optax 0.2.7` omits `chex` from its direct dependencies. If the application imports it too, a successful import in an older environment can hide a missing declaration. I would check again after a clean installation.

## A question to consider

When moving to `optax 0.2.7`, which package in your environment sets the tightest constraint on `chex`? What version would the resolver pick after the upgrade?

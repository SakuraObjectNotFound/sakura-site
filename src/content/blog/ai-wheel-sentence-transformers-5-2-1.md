---
title: "sentence-transformers 5.2.1 · numpy in the dependency manifest"
description: "In sentence-transformers, numpy went from “no direct entry” in 5.2.0 to “unspecified” in 5.2.1. Who invited it into the environment? Start with the wheel’s guest list."
pubDate: 2026-01-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-26", "source": "https://pypi.org/project/sentence-transformers/5.2.1/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "sentence-transformers 5.2.0 → 5.2.1，numpy 的声明从「未列入直接依赖」变为「未限定版本」。谁把它带进环境的？先翻发行包的直接依赖。"
updatedDate: 2026-12-12
---

## Comparing 5.2.0 with 5.2.1

Find `numpy` in the lockfile for your deployed application. Compare the pinned version with the declarations for 5.2.0 and 5.2.1. A dependency can also arrive through another package.

| Release | Declaration for numpy |
|---|---|
| 5.2.0 | not listed directly |
| 5.2.1 | any version |

## Inspect both wheels

The comparison uses `sentence_transformers-5.2.0-py3-none-any.whl` and `sentence_transformers-5.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sentence_transformers-5.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "sentence_transformers-5.2.1-py3-none-any.whl"
```

[PyPI · 5.2.0 · 2025-12-11](https://pypi.org/project/sentence-transformers/5.2.0/#files) · [PyPI · 5.2.1 · 2026-01-26](https://pypi.org/project/sentence-transformers/5.2.1/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

`sentence-transformers 5.2.1` lists `numpy` as a direct dependency. I would check the 5.2.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `sentence-transformers 5.2.1`, which package in your environment sets the tightest constraint on `numpy`? What version would the resolver pick after the upgrade?

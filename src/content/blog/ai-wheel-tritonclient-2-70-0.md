---
title: "tritonclient 2.70.0 · ml-dtypes in the dependency manifest"
description: "In tritonclient, ml-dtypes went from “no direct entry” in 2.69.0 to “<=0.5.4” in 2.70.0. A package has friends of friends. Direct requirements tell just one layer of the story."
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/tritonclient/2.70.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "tritonclient 2.69.0 → 2.70.0，ml-dtypes 的声明从「未列入直接依赖」变为「<=0.5.4」。包管理器有自己的朋友圈，直接依赖只占一层。"
updatedDate: 2026-12-12
---

## Comparing 2.69.0 with 2.70.0

Find `ml-dtypes` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.69.0 and 2.70.0. A dependency can also arrive through another package.

| Release | Declaration for ml-dtypes |
|---|---|
| 2.69.0 | not listed directly |
| 2.70.0 | `<=0.5.4` |

## Inspect both wheels

The comparison uses `tritonclient-2.69.0-py3-none-any.whl` and `tritonclient-2.70.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "tritonclient-2.69.0-py3-none-any.whl"
python inspect_ai_wheel.py "tritonclient-2.70.0-py3-none-any.whl"
```

[PyPI · 2.69.0 · 2026-06-02](https://pypi.org/project/tritonclient/2.69.0/#files) · [PyPI · 2.70.0 · 2026-06-26](https://pypi.org/project/tritonclient/2.70.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

`tritonclient 2.70.0` lists `ml-dtypes` as a direct dependency. I would check the 2.69.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `tritonclient 2.70.0`, which package in your environment sets the tightest constraint on `ml-dtypes`? What version would the resolver pick after the upgrade?

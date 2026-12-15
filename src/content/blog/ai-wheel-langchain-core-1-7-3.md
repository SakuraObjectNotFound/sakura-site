---
title: "langchain-core 1.7.3 · certifi in the dependency manifest"
description: "An environment is a group photo. Direct dependencies are just the front row. In langchain-core, certifi went from “no direct entry” in 1.7.2 to “>=2026.10.19” in 1.7.3."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/langchain-core/1.7.3/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "装好的环境像张合影，直接依赖只是前排。langchain-core 1.7.2 → 1.7.3，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。"
updatedDate: 2026-12-12
---

## Comparing 1.7.2 with 1.7.3

Find `certifi` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.7.2 and 1.7.3. A dependency can also arrive through another package.

| Release | Declaration for certifi |
|---|---|
| 1.7.2 | not listed directly |
| 1.7.3 | `>=2026.10.19` |

## Inspect both wheels

The comparison uses `langchain_core-1.7.2-py3-none-any.whl` and `langchain_core-1.7.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_core-1.7.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_core-1.7.3-py3-none-any.whl"
```

[PyPI · 1.7.2 · 2026-10-29](https://pypi.org/project/langchain-core/1.7.2/#files) · [PyPI · 1.7.3 · 2026-10-29](https://pypi.org/project/langchain-core/1.7.3/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

`langchain-core 1.7.3` lists `certifi` as a direct dependency. I would check the 1.7.2 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `langchain-core 1.7.3`, which package in your environment sets the tightest constraint on `certifi`? What version would the resolver pick after the upgrade?

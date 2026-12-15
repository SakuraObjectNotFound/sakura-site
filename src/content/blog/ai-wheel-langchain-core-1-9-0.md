---
title: "langchain-core 1.9.0 · jsonpointer in the dependency manifest"
description: "In langchain-core, jsonpointer went from “no direct entry” in 1.8.5 to “>=1.9” in 1.9.0. A package has friends of friends. Direct requirements tell just one layer of the story."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/langchain-core/1.9.0/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-core 1.8.5 → 1.9.0，jsonpointer 的声明从「未列入直接依赖」变为「>=1.9」。包管理器有自己的朋友圈，直接依赖只占一层。"
updatedDate: 2026-12-12
---

## Comparing 1.8.5 with 1.9.0

Find `jsonpointer` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.8.5 and 1.9.0. A dependency can also arrive through another package.

| Release | Declaration for jsonpointer |
|---|---|
| 1.8.5 | not listed directly |
| 1.9.0 | `>=1.9` |

## Inspect both wheels

The comparison uses `langchain_core-1.8.5-py3-none-any.whl` and `langchain_core-1.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_core-1.8.5-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_core-1.9.0-py3-none-any.whl"
```

[PyPI · 1.8.5 · 2026-11-25](https://pypi.org/project/langchain-core/1.8.5/#files) · [PyPI · 1.9.0 · 2026-12-03](https://pypi.org/project/langchain-core/1.9.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

`langchain-core 1.9.0` lists `jsonpointer` as a direct dependency. I would check the 1.8.5 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `langchain-core 1.9.0`, which package in your environment sets the tightest constraint on `jsonpointer`? What version would the resolver pick after the upgrade?

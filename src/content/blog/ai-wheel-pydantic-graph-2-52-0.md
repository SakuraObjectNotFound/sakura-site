---
title: "pydantic-graph 2.52.0 · anyio in the dependency manifest"
description: "In pydantic-graph, anyio went from “no direct entry” in 1.107.7 to “>=4.7.0” in 2.52.0. Check the shopping list before the installer starts swapping ingredients."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-graph/2.52.0/#files", "publisher": "pydantic-graph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "pydantic-graph 1.107.7 → 2.52.0，anyio 的声明从「未列入直接依赖」变为「>=4.7.0」。升级前对一遍采购单，免得安装时现场换菜。"
updatedDate: 2026-12-12
---

## Comparing 1.107.7 with 2.52.0

Find `anyio` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.107.7 and 2.52.0. A dependency can also arrive through another package.

| Release | Declaration for anyio |
|---|---|
| 1.107.7 | not listed directly |
| 2.52.0 | `>=4.7.0` |

## Inspect both wheels

The comparison uses `pydantic_graph-1.107.7-py3-none-any.whl` and `pydantic_graph-2.52.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_graph-1.107.7-py3-none-any.whl"
python inspect_ai_wheel.py "pydantic_graph-2.52.0-py3-none-any.whl"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-graph/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-graph/2.52.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

`pydantic-graph 2.52.0` lists `anyio` as a direct dependency. I would check the 1.107.7 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `pydantic-graph 2.52.0`, which package in your environment sets the tightest constraint on `anyio`? What version would the resolver pick after the upgrade?

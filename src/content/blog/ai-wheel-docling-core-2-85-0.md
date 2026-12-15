---
title: "docling-core 2.85.0 · doclang in the dependency manifest"
description: "Check the shopping list before the installer starts swapping ingredients. In docling-core, doclang went from “no direct entry” in 2.84.0 to “<0.8,>=0.7” in 2.85.0."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/docling-core/2.85.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "升级前对一遍采购单，免得安装时现场换菜。docling-core 2.84.0 → 2.85.0，doclang 的声明从「未列入直接依赖」变为「<0.8,>=0.7」。"
updatedDate: 2026-12-12
---

## Comparing 2.84.0 with 2.85.0

Find `doclang` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.84.0 and 2.85.0. A dependency can also arrive through another package.

| Release | Declaration for doclang |
|---|---|
| 2.84.0 | not listed directly |
| 2.85.0 | `<0.8,>=0.7` |

## Inspect both wheels

The comparison uses `docling_core-2.84.0-py3-none-any.whl` and `docling_core-2.85.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.84.0-py3-none-any.whl"
python inspect_ai_wheel.py "docling_core-2.85.0-py3-none-any.whl"
```

[PyPI · 2.84.0 · 2026-06-23](https://pypi.org/project/docling-core/2.84.0/#files) · [PyPI · 2.85.0 · 2026-06-25](https://pypi.org/project/docling-core/2.85.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

`docling-core 2.85.0` lists `doclang` as a direct dependency. I would check the 2.84.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `docling-core 2.85.0`, which package in your environment sets the tightest constraint on `doclang`? What version would the resolver pick after the upgrade?

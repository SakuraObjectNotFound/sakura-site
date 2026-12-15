---
title: "txtai 9.13.0 · tqdm in the dependency manifest"
description: "A package has friends of friends. Direct requirements tell just one layer of the story. In txtai, tqdm went from “no direct entry” in 9.12.0 to “>=4.66.3” in 9.13.0."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/txtai/9.13.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "包管理器有自己的朋友圈，直接依赖只占一层。txtai 9.12.0 → 9.13.0，tqdm 的声明从「未列入直接依赖」变为「>=4.66.3」。"
updatedDate: 2026-12-12
---

## Comparing 9.12.0 with 9.13.0

Find `tqdm` in the lockfile for your deployed application. Compare the pinned version with the declarations for 9.12.0 and 9.13.0. A dependency can also arrive through another package.

| Release | Declaration for tqdm |
|---|---|
| 9.12.0 | not listed directly |
| 9.13.0 | `>=4.66.3` |

## Inspect both wheels

The comparison uses `txtai-9.12.0-py3-none-any.whl` and `txtai-9.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "txtai-9.12.0-py3-none-any.whl"
python inspect_ai_wheel.py "txtai-9.13.0-py3-none-any.whl"
```

[PyPI · 9.12.0 · 2026-07-30](https://pypi.org/project/txtai/9.12.0/#files) · [PyPI · 9.13.0 · 2026-08-27](https://pypi.org/project/txtai/9.13.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`txtai 9.13.0` lists `tqdm` as a direct dependency. I would check the 9.12.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `txtai 9.13.0`, which package in your environment sets the tightest constraint on `tqdm`? What version would the resolver pick after the upgrade?

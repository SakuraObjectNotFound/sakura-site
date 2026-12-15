---
title: "weaviate-client 4.21.2 · packaging in the dependency manifest"
description: "A direct requirement changed its tune. Ask the lockfile for its side. In weaviate-client, packaging went from “no direct entry” in 4.21.0 to “>=21.0” in 4.21.2."
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/weaviate-client/4.21.2/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "直接依赖改了口风，别忘了问问锁文件。weaviate-client 4.21.0 → 4.21.2，packaging 的声明从「未列入直接依赖」变为「>=21.0」。"
updatedDate: 2026-12-12
---

## Comparing 4.21.0 with 4.21.2

Find `packaging` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.21.0 and 4.21.2. A dependency can also arrive through another package.

| Release | Declaration for packaging |
|---|---|
| 4.21.0 | not listed directly |
| 4.21.2 | `>=21.0` |

## Inspect both wheels

The comparison uses `weaviate_client-4.21.0-py3-none-any.whl` and `weaviate_client-4.21.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weaviate_client-4.21.0-py3-none-any.whl"
python inspect_ai_wheel.py "weaviate_client-4.21.2-py3-none-any.whl"
```

[PyPI · 4.21.0 · 2026-04-23](https://pypi.org/project/weaviate-client/4.21.0/#files) · [PyPI · 4.21.2 · 2026-05-29](https://pypi.org/project/weaviate-client/4.21.2/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

`weaviate-client 4.21.2` lists `packaging` as a direct dependency. I would check the 4.21.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `weaviate-client 4.21.2`, which package in your environment sets the tightest constraint on `packaging`? What version would the resolver pick after the upgrade?

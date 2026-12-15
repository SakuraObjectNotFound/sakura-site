---
title: "haystack-ai 3.6.0 · pydantic-core in the dependency manifest"
description: "In haystack-ai, pydantic-core went from “no direct entry” in 3.5.0 to “unspecified” in 3.6.0. Roll call for dependencies. Which version is sitting in the lockfile?"
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/haystack-ai/3.6.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "haystack-ai 3.5.0 → 3.6.0，pydantic-core 的声明从「未列入直接依赖」变为「未限定版本」。依赖名单重新点名，锁文件里坐着哪一版？"
updatedDate: 2026-12-12
---

## Comparing 3.5.0 with 3.6.0

Find `pydantic-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.5.0 and 3.6.0. A dependency can also arrive through another package.

| Release | Declaration for pydantic-core |
|---|---|
| 3.5.0 | not listed directly |
| 3.6.0 | any version |

## Inspect both wheels

The comparison uses `haystack_ai-3.5.0-py3-none-any.whl` and `haystack_ai-3.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-3.5.0-py3-none-any.whl"
python inspect_ai_wheel.py "haystack_ai-3.6.0-py3-none-any.whl"
```

[PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/haystack-ai/3.5.0/#files) · [PyPI · 3.6.0 · 2026-12-10](https://pypi.org/project/haystack-ai/3.6.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

`haystack-ai 3.6.0` lists `pydantic-core` as a direct dependency. I would check the 3.5.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `haystack-ai 3.6.0`, which package in your environment sets the tightest constraint on `pydantic-core`? What version would the resolver pick after the upgrade?

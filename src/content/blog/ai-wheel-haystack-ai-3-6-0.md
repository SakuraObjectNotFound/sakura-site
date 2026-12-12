---
title: "haystack-ai 3.6.0 · pydantic-core in the dependency manifest"
description: "Compare the haystack-ai manifests for 3.5.0 and 3.6.0 to see how pydantic-core affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/haystack-ai/3.6.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 3.5.0 与 3.6.0 的发行元数据，检查 pydantic-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

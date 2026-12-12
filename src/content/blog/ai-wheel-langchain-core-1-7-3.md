---
title: "langchain-core 1.7.3 · certifi in the dependency manifest"
description: "Compare the langchain-core manifests for 1.7.2 and 1.7.3 to see how certifi affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/langchain-core/1.7.3/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-core 1.7.2 与 1.7.3 的发行元数据，检查 certifi 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

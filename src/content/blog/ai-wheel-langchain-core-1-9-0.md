---
title: "langchain-core 1.9.0 · jsonpointer in the dependency manifest"
description: "Compare the langchain-core manifests for 1.8.5 and 1.9.0 to see how jsonpointer affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/langchain-core/1.9.0/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-core 1.8.5 与 1.9.0 的发行元数据，检查 jsonpointer 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

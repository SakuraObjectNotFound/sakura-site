---
title: "langgraph-sdk 0.4.0 · websockets in the dependency manifest"
description: "Compare the langgraph-sdk manifests for 0.3.15 and 0.4.0 to see how websockets affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://pypi.org/project/langgraph-sdk/0.4.0/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph-sdk 0.3.15 与 0.4.0 的发行元数据，检查 websockets 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.3.15 with 0.4.0

Find `websockets` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.3.15 and 0.4.0. A dependency can also arrive through another package.

| Release | Declaration for websockets |
|---|---|
| 0.3.15 | not listed directly |
| 0.4.0 | `<16,>=14` |

## Inspect both wheels

The comparison uses `langgraph_sdk-0.3.15-py3-none-any.whl` and `langgraph_sdk-0.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.3.15-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_sdk-0.4.0-py3-none-any.whl"
```

[PyPI · 0.3.15 · 2026-05-22](https://pypi.org/project/langgraph-sdk/0.3.15/#files) · [PyPI · 0.4.0 · 2026-05-28](https://pypi.org/project/langgraph-sdk/0.4.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

`langgraph-sdk 0.4.0` lists `websockets` as a direct dependency. I would check the 0.3.15 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `langgraph-sdk 0.4.0`, which package in your environment sets the tightest constraint on `websockets`? What version would the resolver pick after the upgrade?

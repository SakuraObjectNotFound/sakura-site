---
title: "langgraph-sdk 0.4.0 · websockets in the dependency manifest"
description: "In langgraph-sdk, websockets went from “no direct entry” in 0.3.15 to “<16,>=14” in 0.4.0. Who invited it into the environment? Start with the wheel’s guest list."
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://pypi.org/project/langgraph-sdk/0.4.0/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langgraph-sdk 0.3.15 → 0.4.0，websockets 的声明从「未列入直接依赖」变为「<16,>=14」。谁把它带进环境的？先翻发行包的直接依赖。"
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

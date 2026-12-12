---
title: "pydantic-graph 2.52.0 · anyio in the dependency manifest"
description: "Compare the pydantic-graph manifests for 1.107.7 and 2.52.0 to see how anyio affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-graph/2.52.0/#files", "publisher": "pydantic-graph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-graph 1.107.7 与 2.52.0 的发行元数据，检查 anyio 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_graph-1.107.7-py3-none-any.whl"
python inspect_ai_wheel.py "pydantic_graph-2.52.0-py3-none-any.whl"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-graph/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-graph/2.52.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

I would place the project lock entry for anyio beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `anyio`? What version would the resolver pick after the upgrade?

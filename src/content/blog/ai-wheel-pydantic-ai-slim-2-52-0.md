---
title: "pydantic-ai-slim 2.52.0 · x_search.x_search_tool now requires native_tool"
description: "Comparing the 1.107.7 and 2.52.0 Python distributions reveals a change to x_search.x_search_tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-ai-slim/2.52.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 1.107.7 和 2.52.0 两份 Python 发行文件，x_search.x_search_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `pydantic_ai.common_tools.x_search.x_search_tool` shows the following differences.

- New names without a default · `native_tool`

## How to check the evidence

The comparison uses `pydantic_ai_slim-1.107.7-py3-none-any.whl` and `pydantic_ai_slim-2.52.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.107.7-py3-none-any.whl" "pydantic_ai.common_tools.x_search.x_search_tool"
python inspect_ai_wheel.py "pydantic_ai_slim-2.52.0-py3-none-any.whl" "pydantic_ai.common_tools.x_search.x_search_tool"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-ai-slim/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-ai-slim/2.52.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `native_tool` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

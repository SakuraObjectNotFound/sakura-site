---
title: "pydantic-ai-slim 1.88.0 · ag_ui.run_ag_ui adds the named parameter allowed_file_url_schemes"
description: "Comparing the 1.87.0 and 1.88.0 Python distributions reveals a change to ag_ui.run_ag_ui. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/pydantic-ai-slim/1.88.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 1.87.0 和 1.88.0 两份 Python 发行文件，ag_ui.run_ag_ui 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `pydantic_ai.ag_ui.run_ag_ui` shows the following differences.

- New named parameters · `allowed_file_url_schemes`

## How to check the evidence

The comparison uses `pydantic_ai_slim-1.87.0-py3-none-any.whl` and `pydantic_ai_slim-1.88.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.87.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
python inspect_ai_wheel.py "pydantic_ai_slim-1.88.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
```

[PyPI · 1.87.0 · 2026-04-25](https://pypi.org/project/pydantic-ai-slim/1.87.0/#files) · [PyPI · 1.88.0 · 2026-04-29](https://pypi.org/project/pydantic-ai-slim/1.88.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `allowed_file_url_schemes` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

---
title: "pydantic-ai-slim 2.77.0 · AbstractAgent.run_stream adds the named parameter compact"
description: "Comparing the 2.76.0 and 2.77.0 Python distributions reveals a change to AbstractAgent.run_stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-28", "source": "https://pypi.org/project/pydantic-ai-slim/2.77.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 2.76.0 和 2.77.0 两份 Python 发行文件，AbstractAgent.run_stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.76.0 with 2.77.0

Compare the signature of `pydantic_ai.agent.abstract.AbstractAgent.run_stream` in 2.76.0 and 2.77.0. Start with the arguments your application passes by name.

- New named parameters · `compact`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-2.76.0-py3-none-any.whl` and `pydantic_ai_slim-2.77.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-2.76.0-py3-none-any.whl" "pydantic_ai.agent.abstract.AbstractAgent.run_stream"
python inspect_ai_wheel.py "pydantic_ai_slim-2.77.0-py3-none-any.whl" "pydantic_ai.agent.abstract.AbstractAgent.run_stream"
```

[PyPI · 2.76.0 · 2026-11-27](https://pypi.org/project/pydantic-ai-slim/2.76.0/#files) · [PyPI · 2.77.0 · 2026-11-28](https://pypi.org/project/pydantic-ai-slim/2.77.0/#files)

## A regression check for your project

Take a working 2.76.0 call to `run_stream` and repeat it on 2.77.0 with the same arguments. Then pass `compact` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.77.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `compact` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `run_stream` use when you omit `compact` in 2.77.0? Which observable result would you compare with 2.76.0?

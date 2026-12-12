---
title: "pydantic-ai-slim 2.36.0 · Agent.instructions adds the named parameter name"
description: "Comparing the 2.35.3 and 2.36.0 Python distributions reveals a change to Agent.instructions. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-29", "source": "https://pypi.org/project/pydantic-ai-slim/2.36.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 2.35.3 和 2.36.0 两份 Python 发行文件，Agent.instructions 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.35.3 with 2.36.0

Compare the signature of `pydantic_ai.agent.Agent.instructions` in 2.35.3 and 2.36.0. Start with the arguments your application passes by name.

- New named parameters · `name`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-2.35.3-py3-none-any.whl` and `pydantic_ai_slim-2.36.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-2.35.3-py3-none-any.whl" "pydantic_ai.agent.Agent.instructions"
python inspect_ai_wheel.py "pydantic_ai_slim-2.36.0-py3-none-any.whl" "pydantic_ai.agent.Agent.instructions"
```

[PyPI · 2.35.3 · 2026-08-28](https://pypi.org/project/pydantic-ai-slim/2.35.3/#files) · [PyPI · 2.36.0 · 2026-08-29](https://pypi.org/project/pydantic-ai-slim/2.36.0/#files)

## A regression check for your project

Take a working 2.35.3 call to `instructions` and repeat it on 2.36.0 with the same arguments. Then pass `name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.36.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `instructions` use when you omit `name` in 2.36.0? Which observable result would you compare with 2.35.3?

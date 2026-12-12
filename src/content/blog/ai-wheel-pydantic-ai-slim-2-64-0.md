---
title: "pydantic-ai-slim 2.64.0 · Agent.system_prompt adds the named parameter name"
description: "Comparing the 2.63.0 and 2.64.0 Python distributions reveals a change to Agent.system_prompt. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-31", "source": "https://pypi.org/project/pydantic-ai-slim/2.64.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 2.63.0 和 2.64.0 两份 Python 发行文件，Agent.system_prompt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.63.0 with 2.64.0

Compare the signature of `pydantic_ai.agent.Agent.system_prompt` in 2.63.0 and 2.64.0. Start with the arguments your application passes by name.

- New named parameters · `name`, `on_change`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-2.63.0-py3-none-any.whl` and `pydantic_ai_slim-2.64.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-2.63.0-py3-none-any.whl" "pydantic_ai.agent.Agent.system_prompt"
python inspect_ai_wheel.py "pydantic_ai_slim-2.64.0-py3-none-any.whl" "pydantic_ai.agent.Agent.system_prompt"
```

[PyPI · 2.63.0 · 2026-10-28](https://pypi.org/project/pydantic-ai-slim/2.63.0/#files) · [PyPI · 2.64.0 · 2026-10-31](https://pypi.org/project/pydantic-ai-slim/2.64.0/#files)

## A regression check for your project

Take a working 2.63.0 call to `system_prompt` and repeat it on 2.64.0 with the same arguments. Then pass `name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.64.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `system_prompt` use when you omit `name` in 2.64.0? Which observable result would you compare with 2.63.0?

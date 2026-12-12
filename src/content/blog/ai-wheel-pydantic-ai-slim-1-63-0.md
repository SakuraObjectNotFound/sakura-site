---
title: "pydantic-ai-slim 1.63.0 · Agent.tool adds the named parameter args_validator"
description: "Comparing the 1.62.0 and 1.63.0 Python distributions reveals a change to Agent.tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/pydantic-ai-slim/1.63.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 1.62.0 和 1.63.0 两份 Python 发行文件，Agent.tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.62.0 with 1.63.0

Compare the signature of `pydantic_ai.agent.Agent.tool` in 1.62.0 and 1.63.0. Start with the arguments your application passes by name.

- New named parameters · `args_validator`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.62.0-py3-none-any.whl` and `pydantic_ai_slim-1.63.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.62.0-py3-none-any.whl" "pydantic_ai.agent.Agent.tool"
python inspect_ai_wheel.py "pydantic_ai_slim-1.63.0-py3-none-any.whl" "pydantic_ai.agent.Agent.tool"
```

[PyPI · 1.62.0 · 2026-02-19](https://pypi.org/project/pydantic-ai-slim/1.62.0/#files) · [PyPI · 1.63.0 · 2026-02-23](https://pypi.org/project/pydantic-ai-slim/1.63.0/#files)

## A regression check for your project

Take a working 1.62.0 call to `tool` and repeat it on 1.63.0 with the same arguments. Then pass `args_validator` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.63.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `args_validator` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `tool` use when you omit `args_validator` in 1.63.0? Which observable result would you compare with 1.62.0?

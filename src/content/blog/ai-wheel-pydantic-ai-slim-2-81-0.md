---
title: "pydantic-ai-slim 2.81.0 · Agent.from_file adds the named parameter capability_namespace"
description: "Comparing the 1.107.12 and 2.81.0 Python distributions reveals a change to Agent.from_file. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/pydantic-ai-slim/2.81.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-ai-slim 的 1.107.12 和 2.81.0 两份 Python 发行文件，Agent.from_file 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.107.12 with 2.81.0

Compare the signature of `pydantic_ai.agent.Agent.from_file` in 1.107.12 and 2.81.0. Start with the arguments your application passes by name.

- New named parameters · `capability_namespace`, `custom_provider_types`, `max_tool_concurrency`

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.107.12-py3-none-any.whl` and `pydantic_ai_slim-2.81.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.107.12-py3-none-any.whl" "pydantic_ai.agent.Agent.from_file"
python inspect_ai_wheel.py "pydantic_ai_slim-2.81.0-py3-none-any.whl" "pydantic_ai.agent.Agent.from_file"
```

[PyPI · 1.107.12 · 2026-12-09](https://pypi.org/project/pydantic-ai-slim/1.107.12/#files) · [PyPI · 2.81.0 · 2026-12-11](https://pypi.org/project/pydantic-ai-slim/2.81.0/#files)

## A regression check for your project

Take a working 1.107.12 call to `from_file` and repeat it on 2.81.0 with the same arguments. Then pass `capability_namespace` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.81.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `capability_namespace` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `from_file` use when you omit `capability_namespace` in 2.81.0? Which observable result would you compare with 1.107.12?

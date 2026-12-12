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

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.107.12-py3-none-any.whl" "pydantic_ai.agent.Agent.from_file"
python inspect_ai_wheel.py "pydantic_ai_slim-2.81.0-py3-none-any.whl" "pydantic_ai.agent.Agent.from_file"
```

[PyPI · 1.107.12 · 2026-12-09](https://pypi.org/project/pydantic-ai-slim/1.107.12/#files) · [PyPI · 2.81.0 · 2026-12-11](https://pypi.org/project/pydantic-ai-slim/2.81.0/#files)

## A regression check for your project

Take a working 1.107.12 call to `from_file` and repeat it on 2.81.0 with the same arguments. Then pass `capability_namespace` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.81.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`pydantic_ai.agent.Agent.from_file` gained `capability_namespace` with a default in 2.81.0. I would first replay the call used in 1.107.12, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `pydantic_ai.agent.Agent.from_file`? What test would tell you whether it still controls `capability_namespace` after the move from 1.107.12 to 2.81.0?

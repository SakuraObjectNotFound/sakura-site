---
title: "atomic-agents 2.6.0 · SchemaTransformer.create_model_from_schema adds the named parameter is_output_schema"
description: "Comparing the 2.5.0 and 2.6.0 Python distributions reveals a change to SchemaTransformer.create_model_from_schema. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-03", "source": "https://pypi.org/project/atomic-agents/2.6.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 atomic-agents 的 2.5.0 和 2.6.0 两份 Python 发行文件，SchemaTransformer.create_model_from_schema 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.5.0 with 2.6.0

Compare the signature of `atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema` in 2.5.0 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `is_output_schema`

## Inspect both wheels

The comparison uses `atomic_agents-2.5.0-py3-none-any.whl` and `atomic_agents-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "atomic_agents-2.5.0-py3-none-any.whl" "atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema"
python inspect_ai_wheel.py "atomic_agents-2.6.0-py3-none-any.whl" "atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema"
```

[PyPI · 2.5.0 · 2025-12-23](https://pypi.org/project/atomic-agents/2.5.0/#files) · [PyPI · 2.6.0 · 2026-01-03](https://pypi.org/project/atomic-agents/2.6.0/#files)

## A regression check for your project

Take a working 2.5.0 call to `create_model_from_schema` and repeat it on 2.6.0 with the same arguments. Then pass `is_output_schema` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `is_output_schema` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_model_from_schema` use when you omit `is_output_schema` in 2.6.0? Which observable result would you compare with 2.5.0?

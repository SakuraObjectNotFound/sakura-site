---
title: "atomic-agents 2.6.0 · SchemaTransformer.create_model_from_schema adds the named parameter is_output_schema"
description: "Is your wrapper still reading the old script? Compare SchemaTransformer.create_model_from_schema in atomic-agents 2.5.0 and 2.6.0. The newer signature names is_output_schema explicitly."
pubDate: 2026-01-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-03", "source": "https://pypi.org/project/atomic-agents/2.6.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？从 atomic-agents 2.5.0 升到 2.6.0，is_output_schema 出现在 SchemaTransformer.create_model_from_schema 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.5.0 with 2.6.0

Compare the signature of `atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema` in 2.5.0 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `is_output_schema`

## Inspect both wheels

The comparison uses `atomic_agents-2.5.0-py3-none-any.whl` and `atomic_agents-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "atomic_agents-2.5.0-py3-none-any.whl" "atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema"
python inspect_ai_wheel.py "atomic_agents-2.6.0-py3-none-any.whl" "atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema"
```

[PyPI · 2.5.0 · 2025-12-23](https://pypi.org/project/atomic-agents/2.5.0/#files) · [PyPI · 2.6.0 · 2026-01-03](https://pypi.org/project/atomic-agents/2.6.0/#files)

## A regression check for your project

Take a working 2.5.0 call to `create_model_from_schema` and repeat it on 2.6.0 with the same arguments. Then pass `is_output_schema` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

`atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema` gained `is_output_schema` with a default in 2.6.0. I would first replay the call used in 2.5.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_model_from_schema` use when you omit `is_output_schema` in 2.6.0? Which observable result would you compare with 2.5.0?

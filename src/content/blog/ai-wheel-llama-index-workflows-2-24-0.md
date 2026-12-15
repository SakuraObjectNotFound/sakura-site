---
title: "llama-index-workflows 2.24.0 · SerializedContext.from_dict_auto adds the named parameter serializer"
description: "Compare SerializedContext.from_dict_auto in llama-index-workflows 2.23.3 and 2.24.0. The newer signature names serializer explicitly. The call site hasn’t moved. The signature pulled up another chair."
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/llama-index-workflows/2.24.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 llama-index-workflows 2.23.3 升到 2.24.0，serializer 出现在 SerializedContext.from_dict_auto 的显式形参里。调用处还没动，形参表已经加了把椅子。"
updatedDate: 2026-12-12
---

## Comparing 2.23.3 with 2.24.0

Compare the signature of `workflows.context.context_types.SerializedContext.from_dict_auto` in 2.23.3 and 2.24.0. Start with the arguments your application passes by name.

- New named parameters · `serializer`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.23.3-py3-none-any.whl` and `llama_index_workflows-2.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.23.3-py3-none-any.whl" "workflows.context.context_types.SerializedContext.from_dict_auto"
python inspect_ai_wheel.py "llama_index_workflows-2.24.0-py3-none-any.whl" "workflows.context.context_types.SerializedContext.from_dict_auto"
```

[PyPI · 2.23.3 · 2026-08-22](https://pypi.org/project/llama-index-workflows/2.23.3/#files) · [PyPI · 2.24.0 · 2026-09-16](https://pypi.org/project/llama-index-workflows/2.24.0/#files)

## A regression check for your project

Take a working 2.23.3 call to `from_dict_auto` and repeat it on 2.24.0 with the same arguments. Then pass `serializer` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.24.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`workflows.context.context_types.SerializedContext.from_dict_auto` gained `serializer` with a default in 2.24.0. I would first replay the call used in 2.23.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `from_dict_auto` use when you omit `serializer` in 2.24.0? Which observable result would you compare with 2.23.3?

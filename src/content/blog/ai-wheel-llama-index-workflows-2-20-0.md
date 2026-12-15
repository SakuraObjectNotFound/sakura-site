---
title: "llama-index-workflows 2.20.0 · validate.validate_graph adds the named parameter catch_error_steps"
description: "llama-index-workflows 2.20.0 adds catch_error_steps to the named parameters of validate.validate_graph compared with 2.19.1. Give that old call a checkup against the new parameter list."
pubDate: 2026-04-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-24", "source": "https://pypi.org/project/llama-index-workflows/2.20.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "llama-index-workflows 2.19.1 → 2.20.0，validate.validate_graph 新增显式参数 catch_error_steps。给旧调用做体检，先摸清新版的形参。"
updatedDate: 2026-12-12
---

## Comparing 2.19.1 with 2.20.0

Compare the signature of `workflows.representation.validate.validate_graph` in 2.19.1 and 2.20.0. Start with the arguments your application passes by name.

- New named parameters · `catch_error_steps`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.19.1-py3-none-any.whl` and `llama_index_workflows-2.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.19.1-py3-none-any.whl" "workflows.representation.validate.validate_graph"
python inspect_ai_wheel.py "llama_index_workflows-2.20.0-py3-none-any.whl" "workflows.representation.validate.validate_graph"
```

[PyPI · 2.19.1 · 2026-04-22](https://pypi.org/project/llama-index-workflows/2.19.1/#files) · [PyPI · 2.20.0 · 2026-04-24](https://pypi.org/project/llama-index-workflows/2.20.0/#files)

## A regression check for your project

Take a working 2.19.1 call to `validate_graph` and repeat it on 2.20.0 with the same arguments. Then pass `catch_error_steps` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.20.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`workflows.representation.validate.validate_graph` gained `catch_error_steps` with a default in 2.20.0. I would first replay the call used in 2.19.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `validate_graph` use when you omit `catch_error_steps` in 2.20.0? Which observable result would you compare with 2.19.1?

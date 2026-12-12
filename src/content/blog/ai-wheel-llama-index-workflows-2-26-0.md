---
title: "llama-index-workflows 2.26.0 · state_store.serialize_dict_state_data adds the named parameter encode"
description: "Comparing the 2.25.0 and 2.26.0 Python distributions reveals a change to state_store.serialize_dict_state_data. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-11", "source": "https://pypi.org/project/llama-index-workflows/2.26.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-index-workflows 的 2.25.0 和 2.26.0 两份 Python 发行文件，state_store.serialize_dict_state_data 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.25.0 with 2.26.0

Compare the signature of `workflows.context.state_store.serialize_dict_state_data` in 2.25.0 and 2.26.0. Start with the arguments your application passes by name.

- New named parameters · `encode`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.25.0-py3-none-any.whl` and `llama_index_workflows-2.26.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.25.0-py3-none-any.whl" "workflows.context.state_store.serialize_dict_state_data"
python inspect_ai_wheel.py "llama_index_workflows-2.26.0-py3-none-any.whl" "workflows.context.state_store.serialize_dict_state_data"
```

[PyPI · 2.25.0 · 2026-09-25](https://pypi.org/project/llama-index-workflows/2.25.0/#files) · [PyPI · 2.26.0 · 2026-10-11](https://pypi.org/project/llama-index-workflows/2.26.0/#files)

## A regression check for your project

Take a working 2.25.0 call to `serialize_dict_state_data` and repeat it on 2.26.0 with the same arguments. Then pass `encode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.26.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `encode` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `serialize_dict_state_data` use when you omit `encode` in 2.26.0? Which observable result would you compare with 2.25.0?

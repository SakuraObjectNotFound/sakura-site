---
title: "llama-index-workflows 2.23.0 · ExternalAsyncioAdapter.get_state_store adds the named parameter namespace"
description: "Comparing the 2.22.2 and 2.23.0 Python distributions reveals a change to ExternalAsyncioAdapter.get_state_store. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-05", "source": "https://pypi.org/project/llama-index-workflows/2.23.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-index-workflows 的 2.22.2 和 2.23.0 两份 Python 发行文件，ExternalAsyncioAdapter.get_state_store 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.22.2 with 2.23.0

Compare the signature of `workflows.plugins.basic.ExternalAsyncioAdapter.get_state_store` in 2.22.2 and 2.23.0. Start with the arguments your application passes by name.

- New named parameters · `namespace`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.22.2-py3-none-any.whl` and `llama_index_workflows-2.23.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.22.2-py3-none-any.whl" "workflows.plugins.basic.ExternalAsyncioAdapter.get_state_store"
python inspect_ai_wheel.py "llama_index_workflows-2.23.0-py3-none-any.whl" "workflows.plugins.basic.ExternalAsyncioAdapter.get_state_store"
```

[PyPI · 2.22.2 · 2026-06-30](https://pypi.org/project/llama-index-workflows/2.22.2/#files) · [PyPI · 2.23.0 · 2026-08-05](https://pypi.org/project/llama-index-workflows/2.23.0/#files)

## A regression check for your project

Take a working 2.22.2 call to `get_state_store` and repeat it on 2.23.0 with the same arguments. Then pass `namespace` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.23.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `namespace` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_state_store` use when you omit `namespace` in 2.23.0? Which observable result would you compare with 2.22.2?

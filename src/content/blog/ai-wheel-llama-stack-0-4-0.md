---
title: "llama-stack 0.4.0 · VectorStoresRoutingTable.openai_create_vector_store_file_batch adds the named parameter params"
description: "Comparing the 0.3.5 and 0.4.0 Python distributions reveals a change to VectorStoresRoutingTable.openai_create_vector_store_file_batch. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-06", "source": "https://pypi.org/project/llama-stack/0.4.0/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-stack 的 0.3.5 和 0.4.0 两份 Python 发行文件，VectorStoresRoutingTable.openai_create_vector_store_file_batch 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.3.5 with 0.4.0

Compare the signature of `llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch` in 0.3.5 and 0.4.0. Start with the arguments your application passes by name.

- New named parameters · `params`
- Names found only in the earlier definition · `file_ids`, `attributes`, `chunking_strategy`
- New names without a default · `params`
- Names formerly required in the definition · `file_ids`

## Inspect both wheels

The comparison uses `llama_stack-0.3.5-py3-none-any.whl` and `llama_stack-0.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_stack-0.3.5-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch"
python inspect_ai_wheel.py "llama_stack-0.4.0-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch"
```

[PyPI · 0.3.5 · 2025-12-15](https://pypi.org/project/llama-stack/0.3.5/#files) · [PyPI · 0.4.0 · 2026-01-06](https://pypi.org/project/llama-stack/0.4.0/#files)

## A regression check for your project

Find a call to `openai_create_vector_store_file_batch` in your tests that worked with 0.3.5. Bind its arguments against the 0.4.0 signature. Record where `params` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `params` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `params`? What should happen if it reaches `openai_create_vector_store_file_batch` without that value?

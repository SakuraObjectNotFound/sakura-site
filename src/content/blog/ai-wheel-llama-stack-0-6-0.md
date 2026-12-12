---
title: "llama-stack 0.6.0 · VectorStoresRoutingTable.query_chunks adds the named parameter request"
description: "Comparing the 0.5.2 and 0.6.0 Python distributions reveals a change to VectorStoresRoutingTable.query_chunks. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://pypi.org/project/llama-stack/0.6.0/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-stack 的 0.5.2 和 0.6.0 两份 Python 发行文件，VectorStoresRoutingTable.query_chunks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.5.2 with 0.6.0

Compare the signature of `llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.query_chunks` in 0.5.2 and 0.6.0. Start with the arguments your application passes by name.

- New named parameters · `request`
- Names found only in the earlier definition · `vector_store_id`, `query`, `params`
- New names without a default · `request`
- Names formerly required in the definition · `vector_store_id`, `query`

## Inspect both wheels

The comparison uses `llama_stack-0.5.2-py3-none-any.whl` and `llama_stack-0.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_stack-0.5.2-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.query_chunks"
python inspect_ai_wheel.py "llama_stack-0.6.0-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.query_chunks"
```

[PyPI · 0.5.2 · 2026-03-06](https://pypi.org/project/llama-stack/0.5.2/#files) · [PyPI · 0.6.0 · 2026-03-11](https://pypi.org/project/llama-stack/0.6.0/#files)

## A regression check for your project

Find a call to `query_chunks` in your tests that worked with 0.5.2. Bind its arguments against the 0.6.0 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `request`? What should happen if it reaches `query_chunks` without that value?

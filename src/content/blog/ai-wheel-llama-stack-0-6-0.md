---
title: "llama-stack 0.6.0 · VectorStoresRoutingTable.query_chunks adds the named parameter request"
description: "Two wheels on the table. Who got the extra seat? Compare VectorStoresRoutingTable.query_chunks in llama-stack 0.5.2 and 0.6.0. The newer signature names request explicitly."
pubDate: 2026-03-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://pypi.org/project/llama-stack/0.6.0/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "两份 wheel 摊在桌上，多出来的座位留给了谁？从 llama-stack 0.5.2 升到 0.6.0，request 出现在 VectorStoresRoutingTable.query_chunks 的显式形参里。"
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

```shell
python inspect_ai_wheel.py "llama_stack-0.5.2-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.query_chunks"
python inspect_ai_wheel.py "llama_stack-0.6.0-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.query_chunks"
```

[PyPI · 0.5.2 · 2026-03-06](https://pypi.org/project/llama-stack/0.5.2/#files) · [PyPI · 0.6.0 · 2026-03-11](https://pypi.org/project/llama-stack/0.6.0/#files)

## A regression check for your project

Find a call to `query_chunks` in your tests that worked with 0.5.2. Bind its arguments against the 0.6.0 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-03/)

## Reflections

`llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.query_chunks` requires `request` in 0.6.0. The name `vector_store_id` from 0.5.2 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.query_chunks`? What test would tell you whether it still controls `request` after the move from 0.5.2 to 0.6.0?

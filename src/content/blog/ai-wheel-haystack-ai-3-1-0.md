---
title: "haystack-ai 3.1.0 · InMemoryDocumentStore.get_metadata_field_unique_values adds the named parameter from_"
description: "Comparing the 3.0.0 and 3.1.0 Python distributions reveals a change to InMemoryDocumentStore.get_metadata_field_unique_values. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/haystack-ai/3.1.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 3.0.0 和 3.1.0 两份 Python 发行文件，InMemoryDocumentStore.get_metadata_field_unique_values 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.0.0 with 3.1.0

Compare the signature of `haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values` in 3.0.0 and 3.1.0. Start with the arguments your application passes by name.

- New named parameters · `from_`, `size`, `filters`

## Inspect both wheels

The comparison uses `haystack_ai-3.0.0-py3-none-any.whl` and `haystack_ai-3.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-3.0.0-py3-none-any.whl" "haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values"
python inspect_ai_wheel.py "haystack_ai-3.1.0-py3-none-any.whl" "haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values"
```

[PyPI · 3.0.0 · 2026-07-20](https://pypi.org/project/haystack-ai/3.0.0/#files) · [PyPI · 3.1.0 · 2026-08-24](https://pypi.org/project/haystack-ai/3.1.0/#files)

## A regression check for your project

Take a working 3.0.0 call to `get_metadata_field_unique_values` and repeat it on 3.1.0 with the same arguments. Then pass `from_` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.1.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values` gained `from_` with a default in 3.1.0. I would first replay the call used in 3.0.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values`? What test would tell you whether it still controls `from_` after the move from 3.0.0 to 3.1.0?

---
title: "elasticsearch-haystack 6.4.0 · ElasticsearchDocumentStore.get_metadata_field_unique_values in the release files"
description: "Comparing the 6.3.0 and 6.4.0 Python distributions reveals a change to ElasticsearchDocumentStore.get_metadata_field_unique_values. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-01", "source": "https://pypi.org/project/elasticsearch-haystack/6.4.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 elasticsearch-haystack 的 6.3.0 和 6.4.0 两份 Python 发行文件，ElasticsearchDocumentStore.get_metadata_field_unique_values 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 6.3.0 with 6.4.0

Compare the signature of `haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.get_metadata_field_unique_values` in 6.3.0 and 6.4.0. Start with the arguments your application passes by name.

- New named parameters · `from_`, `filters`
- Names found only in the earlier definition · `after`

## Inspect both wheels

The comparison uses `elasticsearch_haystack-6.3.0-py3-none-any.whl` and `elasticsearch_haystack-6.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-6.3.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.get_metadata_field_unique_values"
python inspect_ai_wheel.py "elasticsearch_haystack-6.4.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.get_metadata_field_unique_values"
```

[PyPI · 6.3.0 · 2026-07-22](https://pypi.org/project/elasticsearch-haystack/6.3.0/#files) · [PyPI · 6.4.0 · 2026-09-01](https://pypi.org/project/elasticsearch-haystack/6.4.0/#files)

## A regression check for your project

Search your call sites for `after`. Trace one value through the wrapper down to `get_metadata_field_unique_values`. Test the call with the same input on 6.3.0 and 6.4.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `from_` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `after` go when you replay a call to `get_metadata_field_unique_values` against 6.4.0? Check the wrapper as well as the function signature.

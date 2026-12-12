---
title: "elasticsearch-haystack 5.5.0 · ElasticsearchSparseEmbeddingRetriever.run_async appears in the wheel"
description: "A comparison of elasticsearch-haystack 5.4.0 and 5.5.0 locates a change at ElasticsearchSparseEmbeddingRetriever.run_async. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-13", "source": "https://pypi.org/project/elasticsearch-haystack/5.5.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 elasticsearch-haystack 5.4.0 与 5.5.0 的 Python 源文件，本次记录定位到 ElasticsearchSparseEmbeddingRetriever.run_async。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `haystack_integrations.components.retrievers.elasticsearch.sparse_embedding_retriever.ElasticsearchSparseEmbeddingRetriever.run_async` in 5.5.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `query_sparse_embedding`, `filters`, `top_k`

Parameters with no declared default include `query_sparse_embedding`.

## How to check the evidence

The comparison uses `elasticsearch_haystack-5.4.0-py3-none-any.whl` and `elasticsearch_haystack-5.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-5.4.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.sparse_embedding_retriever.ElasticsearchSparseEmbeddingRetriever.run_async"
python inspect_ai_wheel.py "elasticsearch_haystack-5.5.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.sparse_embedding_retriever.ElasticsearchSparseEmbeddingRetriever.run_async"
```

[PyPI · 5.4.0 · 2026-04-10](https://pypi.org/project/elasticsearch-haystack/5.4.0/#files) · [PyPI · 5.5.0 · 2026-04-13](https://pypi.org/project/elasticsearch-haystack/5.5.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would look up references to `run_async` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

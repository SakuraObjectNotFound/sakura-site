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
updatedDate: 2026-12-12
---

## Comparing 5.4.0 with 5.5.0

The inspected source contains a definition for `haystack_integrations.components.retrievers.elasticsearch.sparse_embedding_retriever.ElasticsearchSparseEmbeddingRetriever.run_async` in 5.5.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `query_sparse_embedding`, `filters`, `top_k`

Parameters with no declared default include `query_sparse_embedding`.

## Inspect both wheels

The comparison uses `elasticsearch_haystack-5.4.0-py3-none-any.whl` and `elasticsearch_haystack-5.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-5.4.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.sparse_embedding_retriever.ElasticsearchSparseEmbeddingRetriever.run_async"
python inspect_ai_wheel.py "elasticsearch_haystack-5.5.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.sparse_embedding_retriever.ElasticsearchSparseEmbeddingRetriever.run_async"
```

[PyPI · 5.4.0 · 2026-04-10](https://pypi.org/project/elasticsearch-haystack/5.4.0/#files) · [PyPI · 5.5.0 · 2026-04-13](https://pypi.org/project/elasticsearch-haystack/5.5.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `run_async`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

The 5.5.0 source contains an async definition for `haystack_integrations.components.retrievers.elasticsearch.sparse_embedding_retriever.ElasticsearchSparseEmbeddingRetriever.run_async`. The scan found none at that path in 5.4.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 5.4.0 and 5.5.0, where should it check whether `run_async` is available?

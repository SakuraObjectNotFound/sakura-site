---
title: "elasticsearch-haystack 6.1.0 · ElasticsearchInferenceHybridRetriever.run_async appears in the wheel"
description: "Still searching the old wheel? Try the other release. elasticsearch-haystack 6.1.0 defines ElasticsearchInferenceHybridRetriever.run_async. The same path in 6.0.0 has no matching definition."
pubDate: 2026-05-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-04", "source": "https://pypi.org/project/elasticsearch-haystack/6.1.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对着旧包找半天？换一份发行文件再试试。elasticsearch-haystack 6.0.0 → 6.1.0，新版源码里找到了 ElasticsearchInferenceHybridRetriever.run_async，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 6.0.0 with 6.1.0

The inspected source contains a definition for `haystack_integrations.components.retrievers.elasticsearch.inference_hybrid_retriever.ElasticsearchInferenceHybridRetriever.run_async` in 6.1.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `query`, `filters`, `top_k`

Parameters with no declared default include `query`.

## Inspect both wheels

The comparison uses `elasticsearch_haystack-6.0.0-py3-none-any.whl` and `elasticsearch_haystack-6.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-6.0.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.inference_hybrid_retriever.ElasticsearchInferenceHybridRetriever.run_async"
python inspect_ai_wheel.py "elasticsearch_haystack-6.1.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.inference_hybrid_retriever.ElasticsearchInferenceHybridRetriever.run_async"
```

[PyPI · 6.0.0 · 2026-04-22](https://pypi.org/project/elasticsearch-haystack/6.0.0/#files) · [PyPI · 6.1.0 · 2026-05-04](https://pypi.org/project/elasticsearch-haystack/6.1.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `run_async`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 6.1.0 source contains an async definition for `haystack_integrations.components.retrievers.elasticsearch.inference_hybrid_retriever.ElasticsearchInferenceHybridRetriever.run_async`. The scan found none at that path in 6.0.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 6.0.0 and 6.1.0, where should it check whether `run_async` is available?

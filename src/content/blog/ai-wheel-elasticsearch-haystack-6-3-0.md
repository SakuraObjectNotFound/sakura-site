---
title: "elasticsearch-haystack 6.3.0 · ElasticsearchDocumentStore.close_async appears in the wheel"
description: "Check the address before putting this name on speed dial. elasticsearch-haystack 6.3.0 defines ElasticsearchDocumentStore.close_async. The same path in 6.2.0 has no matching definition."
pubDate: 2026-07-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-22", "source": "https://pypi.org/project/elasticsearch-haystack/6.3.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "先认门牌，再决定要不要把它写进调用代码。elasticsearch-haystack 6.2.0 → 6.3.0，新版源码里找到了 ElasticsearchDocumentStore.close_async，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 6.2.0 with 6.3.0

The inspected source contains a definition for `haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.close_async` in 6.3.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `elasticsearch_haystack-6.2.0-py3-none-any.whl` and `elasticsearch_haystack-6.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-6.2.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.close_async"
python inspect_ai_wheel.py "elasticsearch_haystack-6.3.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.close_async"
```

[PyPI · 6.2.0 · 2026-07-14](https://pypi.org/project/elasticsearch-haystack/6.2.0/#files) · [PyPI · 6.3.0 · 2026-07-22](https://pypi.org/project/elasticsearch-haystack/6.3.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `close_async`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 6.3.0 source contains an async definition for `haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.close_async`. The scan found none at that path in 6.2.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 6.2.0 and 6.3.0, where should it check whether `close_async` is available?

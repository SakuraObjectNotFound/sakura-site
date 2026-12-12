---
title: "elasticsearch-haystack 6.3.0 · ElasticsearchDocumentStore.close_async appears in the wheel"
description: "A comparison of elasticsearch-haystack 6.2.0 and 6.3.0 locates a change at ElasticsearchDocumentStore.close_async. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-22", "source": "https://pypi.org/project/elasticsearch-haystack/6.3.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 elasticsearch-haystack 6.2.0 与 6.3.0 的 Python 源文件，本次记录定位到 ElasticsearchDocumentStore.close_async。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.close_async` in 6.3.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## How to check the evidence

The comparison uses `elasticsearch_haystack-6.2.0-py3-none-any.whl` and `elasticsearch_haystack-6.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-6.2.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.close_async"
python inspect_ai_wheel.py "elasticsearch_haystack-6.3.0-py3-none-any.whl" "haystack_integrations.document_stores.elasticsearch.document_store.ElasticsearchDocumentStore.close_async"
```

[PyPI · 6.2.0 · 2026-07-14](https://pypi.org/project/elasticsearch-haystack/6.2.0/#files) · [PyPI · 6.3.0 · 2026-07-22](https://pypi.org/project/elasticsearch-haystack/6.3.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would look up references to `close_async` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

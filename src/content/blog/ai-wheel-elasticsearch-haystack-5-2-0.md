---
title: "elasticsearch-haystack 5.2.0 · ElasticsearchSQLRetriever.run_async appears in the wheel"
description: "A comparison of elasticsearch-haystack 5.1.1 and 5.2.0 locates a change at ElasticsearchSQLRetriever.run_async. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-02", "source": "https://pypi.org/project/elasticsearch-haystack/5.2.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 elasticsearch-haystack 5.1.1 与 5.2.0 的 Python 源文件，本次记录定位到 ElasticsearchSQLRetriever.run_async。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 5.1.1 with 5.2.0

The inspected source contains a definition for `haystack_integrations.components.retrievers.elasticsearch.sql_retriever.ElasticsearchSQLRetriever.run_async` in 5.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `query`, `document_store`, `fetch_size`

Parameters with no declared default include `query`.

## Inspect both wheels

The comparison uses `elasticsearch_haystack-5.1.1-py3-none-any.whl` and `elasticsearch_haystack-5.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-5.1.1-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.sql_retriever.ElasticsearchSQLRetriever.run_async"
python inspect_ai_wheel.py "elasticsearch_haystack-5.2.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.sql_retriever.ElasticsearchSQLRetriever.run_async"
```

[PyPI · 5.1.1 · 2026-01-29](https://pypi.org/project/elasticsearch-haystack/5.1.1/#files) · [PyPI · 5.2.0 · 2026-02-02](https://pypi.org/project/elasticsearch-haystack/5.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `run_async`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would look up references to `run_async` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 5.1.1 and 5.2.0, where should it check whether `run_async` is available?

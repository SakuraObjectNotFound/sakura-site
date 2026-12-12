---
title: "haystack-ai 2.30.0 · CountDocumentsAsyncTest.test_count_not_empty_async appears in the wheel"
description: "A comparison of haystack-ai 2.29.0 and 2.30.0 locates a change at CountDocumentsAsyncTest.test_count_not_empty_async. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-03", "source": "https://pypi.org/project/haystack-ai/2.30.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 haystack-ai 2.29.0 与 2.30.0 的 Python 源文件，本次记录定位到 CountDocumentsAsyncTest.test_count_not_empty_async。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.29.0 with 2.30.0

The inspected source contains a definition for `haystack.testing.document_store_async.CountDocumentsAsyncTest.test_count_not_empty_async` in 2.30.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `document_store`

Parameters with no declared default include `document_store`.

## Inspect both wheels

The comparison uses `haystack_ai-2.29.0-py3-none-any.whl` and `haystack_ai-2.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-2.29.0-py3-none-any.whl" "haystack.testing.document_store_async.CountDocumentsAsyncTest.test_count_not_empty_async"
python inspect_ai_wheel.py "haystack_ai-2.30.0-py3-none-any.whl" "haystack.testing.document_store_async.CountDocumentsAsyncTest.test_count_not_empty_async"
```

[PyPI · 2.29.0 · 2026-05-12](https://pypi.org/project/haystack-ai/2.29.0/#files) · [PyPI · 2.30.0 · 2026-06-03](https://pypi.org/project/haystack-ai/2.30.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `test_count_not_empty_async`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

The 2.30.0 source contains an async definition for `haystack.testing.document_store_async.CountDocumentsAsyncTest.test_count_not_empty_async`. The scan found none at that path in 2.29.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.29.0 and 2.30.0, where should it check whether `test_count_not_empty_async` is available?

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
---

## What changed in the distributions

The inspected source contains a definition for `haystack.testing.document_store_async.CountDocumentsAsyncTest.test_count_not_empty_async` in 2.30.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `document_store`

Parameters with no declared default include `document_store`.

## How to check the evidence

The comparison uses `haystack_ai-2.29.0-py3-none-any.whl` and `haystack_ai-2.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.29.0-py3-none-any.whl" "haystack.testing.document_store_async.CountDocumentsAsyncTest.test_count_not_empty_async"
python inspect_ai_wheel.py "haystack_ai-2.30.0-py3-none-any.whl" "haystack.testing.document_store_async.CountDocumentsAsyncTest.test_count_not_empty_async"
```

[PyPI · 2.29.0 · 2026-05-12](https://pypi.org/project/haystack-ai/2.29.0/#files) · [PyPI · 2.30.0 · 2026-06-03](https://pypi.org/project/haystack-ai/2.30.0/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `test_count_not_empty_async` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

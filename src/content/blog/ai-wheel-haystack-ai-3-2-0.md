---
title: "haystack-ai 3.2.0 · logging.bound_event_dict_values appears in the wheel"
description: "haystack-ai 3.2.0 defines logging.bound_event_dict_values. The same path in 3.1.1 has no matching definition. Same address, but only the newer wheel answers the door."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/haystack-ai/3.2.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "haystack-ai 3.1.1 → 3.2.0，新版源码里找到了 logging.bound_event_dict_values，旧包同一路径没有对应定义。同一个门牌，翻到新版才有人应门。"
updatedDate: 2026-12-12
---

## Comparing 3.1.1 with 3.2.0

The inspected source contains a definition for `haystack.logging.bound_event_dict_values` in 3.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `_`, `__`, `event_dict`

Parameters with no declared default include `_`, `__`, `event_dict`.

## Inspect both wheels

The comparison uses `haystack_ai-3.1.1-py3-none-any.whl` and `haystack_ai-3.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-3.1.1-py3-none-any.whl" "haystack.logging.bound_event_dict_values"
python inspect_ai_wheel.py "haystack_ai-3.2.0-py3-none-any.whl" "haystack.logging.bound_event_dict_values"
```

[PyPI · 3.1.1 · 2026-09-03](https://pypi.org/project/haystack-ai/3.1.1/#files) · [PyPI · 3.2.0 · 2026-09-24](https://pypi.org/project/haystack-ai/3.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `bound_event_dict_values`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

The 3.2.0 source contains a synchronous definition for `haystack.logging.bound_event_dict_values`. The scan found none at that path in 3.1.1. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 3.1.1 and 3.2.0, where should it check whether `bound_event_dict_values` is available?

---
title: "haystack-ai 3.2.0 · logging.bound_event_dict_values appears in the wheel"
description: "A comparison of haystack-ai 3.1.1 and 3.2.0 locates a change at logging.bound_event_dict_values. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/haystack-ai/3.2.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 haystack-ai 3.1.1 与 3.2.0 的 Python 源文件，本次记录定位到 logging.bound_event_dict_values。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 3.1.1 with 3.2.0

The inspected source contains a definition for `haystack.logging.bound_event_dict_values` in 3.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `_`, `__`, `event_dict`

Parameters with no declared default include `_`, `__`, `event_dict`.

## Inspect both wheels

The comparison uses `haystack_ai-3.1.1-py3-none-any.whl` and `haystack_ai-3.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-3.1.1-py3-none-any.whl" "haystack.logging.bound_event_dict_values"
python inspect_ai_wheel.py "haystack_ai-3.2.0-py3-none-any.whl" "haystack.logging.bound_event_dict_values"
```

[PyPI · 3.1.1 · 2026-09-03](https://pypi.org/project/haystack-ai/3.1.1/#files) · [PyPI · 3.2.0 · 2026-09-24](https://pypi.org/project/haystack-ai/3.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `bound_event_dict_values`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `bound_event_dict_values` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 3.1.1 and 3.2.0, where should it check whether `bound_event_dict_values` is available?

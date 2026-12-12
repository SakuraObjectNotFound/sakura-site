---
title: "langgraph-sdk 0.3.12 · cache.swr appears in the wheel"
description: "A comparison of langgraph-sdk 0.3.11 and 0.3.12 locates a change at cache.swr. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/langgraph-sdk/0.3.12/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langgraph-sdk 0.3.11 与 0.3.12 的 Python 源文件，本次记录定位到 cache.swr。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.3.11 with 0.3.12

The inspected source contains a definition for `langgraph_sdk.cache.swr` in 0.3.12. The corresponding path in the other wheel has no matching definition.

Named parameters: `key`, `loader`, `fresh_for`, `max_age`, `model`

Parameters with no declared default include `key`, `loader`.

## Inspect both wheels

The comparison uses `langgraph_sdk-0.3.11-py3-none-any.whl` and `langgraph_sdk-0.3.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.3.11-py3-none-any.whl" "langgraph_sdk.cache.swr"
python inspect_ai_wheel.py "langgraph_sdk-0.3.12-py3-none-any.whl" "langgraph_sdk.cache.swr"
```

[PyPI · 0.3.11 · 2026-03-11](https://pypi.org/project/langgraph-sdk/0.3.11/#files) · [PyPI · 0.3.12 · 2026-03-18](https://pypi.org/project/langgraph-sdk/0.3.12/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `swr`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would look up references to `swr` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.3.11 and 0.3.12, where should it check whether `swr` is available?

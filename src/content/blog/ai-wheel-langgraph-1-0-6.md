---
title: "langgraph 1.0.6 · types.ensure_valid_checkpointer appears in the wheel"
description: "A comparison of langgraph 1.0.5 and 1.0.6 locates a change at types.ensure_valid_checkpointer. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/langgraph/1.0.6/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langgraph 1.0.5 与 1.0.6 的 Python 源文件，本次记录定位到 types.ensure_valid_checkpointer。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.0.5 with 1.0.6

The inspected source contains a definition for `langgraph.types.ensure_valid_checkpointer` in 1.0.6. The corresponding path in the other wheel has no matching definition.

Named parameters: `checkpointer`

Parameters with no declared default include `checkpointer`.

## Inspect both wheels

The comparison uses `langgraph-1.0.5-py3-none-any.whl` and `langgraph-1.0.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph-1.0.5-py3-none-any.whl" "langgraph.types.ensure_valid_checkpointer"
python inspect_ai_wheel.py "langgraph-1.0.6-py3-none-any.whl" "langgraph.types.ensure_valid_checkpointer"
```

[PyPI · 1.0.5 · 2025-12-12](https://pypi.org/project/langgraph/1.0.5/#files) · [PyPI · 1.0.6 · 2026-01-12](https://pypi.org/project/langgraph/1.0.6/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `ensure_valid_checkpointer`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 1.0.6 source contains a synchronous definition for `langgraph.types.ensure_valid_checkpointer`. The scan found none at that path in 1.0.5. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.0.5 and 1.0.6, where should it check whether `ensure_valid_checkpointer` is available?

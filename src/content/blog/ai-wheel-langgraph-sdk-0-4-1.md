---
title: "langgraph-sdk 0.4.1 · MessagesDecoder.feed appears in the wheel"
description: "A comparison of langgraph-sdk 0.4.0 and 0.4.1 locates a change at MessagesDecoder.feed. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-01", "source": "https://pypi.org/project/langgraph-sdk/0.4.1/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langgraph-sdk 0.4.0 与 0.4.1 的 Python 源文件，本次记录定位到 MessagesDecoder.feed。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.4.0 with 0.4.1

The inspected source contains a definition for `langgraph_sdk.stream.decoders.MessagesDecoder.feed` in 0.4.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `event`

Parameters with no declared default include `event`.

## Inspect both wheels

The comparison uses `langgraph_sdk-0.4.0-py3-none-any.whl` and `langgraph_sdk-0.4.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.4.0-py3-none-any.whl" "langgraph_sdk.stream.decoders.MessagesDecoder.feed"
python inspect_ai_wheel.py "langgraph_sdk-0.4.1-py3-none-any.whl" "langgraph_sdk.stream.decoders.MessagesDecoder.feed"
```

[PyPI · 0.4.0 · 2026-05-28](https://pypi.org/project/langgraph-sdk/0.4.0/#files) · [PyPI · 0.4.1 · 2026-06-01](https://pypi.org/project/langgraph-sdk/0.4.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `feed`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `feed` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.4.0 and 0.4.1, where should it check whether `feed` is available?

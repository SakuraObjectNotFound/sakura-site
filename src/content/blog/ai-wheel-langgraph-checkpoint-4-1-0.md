---
title: "langgraph-checkpoint 4.1.0 · InMemorySaver.get_delta_channel_history appears in the wheel"
description: "A comparison of langgraph-checkpoint 4.0.3 and 4.1.0 locates a change at InMemorySaver.get_delta_channel_history. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/langgraph-checkpoint/4.1.0/#files", "publisher": "langgraph-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langgraph-checkpoint 4.0.3 与 4.1.0 的 Python 源文件，本次记录定位到 InMemorySaver.get_delta_channel_history。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 4.0.3 with 4.1.0

The inspected source contains a definition for `langgraph.checkpoint.memory.InMemorySaver.get_delta_channel_history` in 4.1.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `config`, `channels`

Parameters with no declared default include `config`, `channels`.

## Inspect both wheels

The comparison uses `langgraph_checkpoint-4.0.3-py3-none-any.whl` and `langgraph_checkpoint-4.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph_checkpoint-4.0.3-py3-none-any.whl" "langgraph.checkpoint.memory.InMemorySaver.get_delta_channel_history"
python inspect_ai_wheel.py "langgraph_checkpoint-4.1.0-py3-none-any.whl" "langgraph.checkpoint.memory.InMemorySaver.get_delta_channel_history"
```

[PyPI · 4.0.3 · 2026-04-27](https://pypi.org/project/langgraph-checkpoint/4.0.3/#files) · [PyPI · 4.1.0 · 2026-05-12](https://pypi.org/project/langgraph-checkpoint/4.1.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `get_delta_channel_history`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `get_delta_channel_history` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 4.0.3 and 4.1.0, where should it check whether `get_delta_channel_history` is available?

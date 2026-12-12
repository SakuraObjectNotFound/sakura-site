---
title: "langgraph-sdk 0.3.3 · CronClient.create_for_thread adds the named parameter end_time"
description: "Comparing the 0.3.2 and 0.3.3 Python distributions reveals a change to CronClient.create_for_thread. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-13", "source": "https://pypi.org/project/langgraph-sdk/0.3.3/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph-sdk 的 0.3.2 和 0.3.3 两份 Python 发行文件，CronClient.create_for_thread 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langgraph_sdk.client.CronClient.create_for_thread` shows the following differences.

- New named parameters · `end_time`

## How to check the evidence

The comparison uses `langgraph_sdk-0.3.2-py3-none-any.whl` and `langgraph_sdk-0.3.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.3.2-py3-none-any.whl" "langgraph_sdk.client.CronClient.create_for_thread"
python inspect_ai_wheel.py "langgraph_sdk-0.3.3-py3-none-any.whl" "langgraph_sdk.client.CronClient.create_for_thread"
```

[PyPI · 0.3.2 · 2026-01-09](https://pypi.org/project/langgraph-sdk/0.3.2/#files) · [PyPI · 0.3.3 · 2026-01-13](https://pypi.org/project/langgraph-sdk/0.3.3/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `end_time` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

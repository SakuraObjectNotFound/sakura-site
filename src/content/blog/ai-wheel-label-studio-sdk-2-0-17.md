---
title: "label-studio-sdk 2.0.17 · TasksClient.create now requires data"
description: "Comparing the 2.0.16 and 2.0.17 Python distributions reveals a change to TasksClient.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-23", "source": "https://pypi.org/project/label-studio-sdk/2.0.17/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.0.16 和 2.0.17 两份 Python 发行文件，TasksClient.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `label_studio_sdk.tasks.client.TasksClient.create` shows the following differences.

- New names without a default · `data`

## How to check the evidence

The comparison uses `label_studio_sdk-2.0.16-py3-none-any.whl` and `label_studio_sdk-2.0.17-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.16-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create"
python inspect_ai_wheel.py "label_studio_sdk-2.0.17-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create"
```

[PyPI · 2.0.16 · 2025-12-09](https://pypi.org/project/label-studio-sdk/2.0.16/#files) · [PyPI · 2.0.17 · 2026-01-23](https://pypi.org/project/label-studio-sdk/2.0.17/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `data` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

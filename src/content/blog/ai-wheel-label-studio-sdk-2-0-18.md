---
title: "label-studio-sdk 2.0.18 · TasksClient.create_event adds the named parameter annotation_draft_id"
description: "Comparing the 2.0.17 and 2.0.18 Python distributions reveals a change to TasksClient.create_event. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-03", "source": "https://pypi.org/project/label-studio-sdk/2.0.18/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.0.17 和 2.0.18 两份 Python 发行文件，TasksClient.create_event 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `label_studio_sdk.tasks.client.TasksClient.create_event` shows the following differences.

- New named parameters · `annotation_draft_id`
- Names found only in the earlier definition · `annotation_draft`

## How to check the evidence

The comparison uses `label_studio_sdk-2.0.17-py3-none-any.whl` and `label_studio_sdk-2.0.18-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.17-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
python inspect_ai_wheel.py "label_studio_sdk-2.0.18-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
```

[PyPI · 2.0.17 · 2026-01-23](https://pypi.org/project/label-studio-sdk/2.0.17/#files) · [PyPI · 2.0.18 · 2026-03-03](https://pypi.org/project/label-studio-sdk/2.0.18/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `annotation_draft_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?

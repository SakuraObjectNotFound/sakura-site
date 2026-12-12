---
title: "label-studio-sdk 2.1.2 · TasksClient.create_event adds the named parameter annotation_draft"
description: "Comparing the 2.1.1 and 2.1.2 Python distributions reveals a change to TasksClient.create_event. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/label-studio-sdk/2.1.2/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.1.1 和 2.1.2 两份 Python 发行文件，TasksClient.create_event 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.1.1 with 2.1.2

Compare the signature of `label_studio_sdk.tasks.client.TasksClient.create_event` in 2.1.1 and 2.1.2. Start with the arguments your application passes by name.

- New named parameters · `annotation_draft`

## Inspect both wheels

The comparison uses `label_studio_sdk-2.1.1-py3-none-any.whl` and `label_studio_sdk-2.1.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.1-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
python inspect_ai_wheel.py "label_studio_sdk-2.1.2-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
```

[PyPI · 2.1.1 · 2026-08-10](https://pypi.org/project/label-studio-sdk/2.1.1/#files) · [PyPI · 2.1.2 · 2026-09-25](https://pypi.org/project/label-studio-sdk/2.1.2/#files)

## A regression check for your project

Take a working 2.1.1 call to `create_event` and repeat it on 2.1.2 with the same arguments. Then pass `annotation_draft` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.2.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `annotation_draft` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_event` use when you omit `annotation_draft` in 2.1.2? Which observable result would you compare with 2.1.1?

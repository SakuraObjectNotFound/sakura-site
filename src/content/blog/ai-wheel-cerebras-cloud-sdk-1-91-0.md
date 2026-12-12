---
title: "cerebras-cloud-sdk 1.91.0 · ModelsResource.list adds the named parameter format"
description: "Comparing the 1.67.0 and 1.91.0 Python distributions reveals a change to ModelsResource.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://pypi.org/project/cerebras-cloud-sdk/1.91.0/#files", "publisher": "cerebras-cloud-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 cerebras-cloud-sdk 的 1.67.0 和 1.91.0 两份 Python 发行文件，ModelsResource.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `cerebras.cloud.sdk.resources.models.ModelsResource.list` shows the following differences.

- New named parameters · `format`

## How to check the evidence

The comparison uses `cerebras_cloud_sdk-1.67.0-py3-none-any.whl` and `cerebras_cloud_sdk-1.91.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cerebras_cloud_sdk-1.67.0-py3-none-any.whl" "cerebras.cloud.sdk.resources.models.ModelsResource.list"
python inspect_ai_wheel.py "cerebras_cloud_sdk-1.91.0-py3-none-any.whl" "cerebras.cloud.sdk.resources.models.ModelsResource.list"
```

[PyPI · 1.67.0 · 2026-01-29](https://pypi.org/project/cerebras-cloud-sdk/1.67.0/#files) · [PyPI · 1.91.0 · 2026-07-16](https://pypi.org/project/cerebras-cloud-sdk/1.91.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `format` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

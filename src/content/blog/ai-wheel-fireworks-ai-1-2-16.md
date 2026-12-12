---
title: "fireworks-ai 1.2.16 · FiretitanServiceClient.create_training_client adds the named parameter projection_head_dim"
description: "Comparing the 1.2.15 and 1.2.16 Python distributions reveals a change to FiretitanServiceClient.create_training_client. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/fireworks-ai/1.2.16/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 fireworks-ai 的 1.2.15 和 1.2.16 两份 Python 发行文件，FiretitanServiceClient.create_training_client 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.15 with 1.2.16

Compare the signature of `fireworks.training.sdk.client.FiretitanServiceClient.create_training_client` in 1.2.15 and 1.2.16. Start with the arguments your application passes by name.

- New named parameters · `projection_head_dim`

## Inspect both wheels

The comparison uses `fireworks_ai-1.2.15-py3-none-any.whl` and `fireworks_ai-1.2.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.15-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanServiceClient.create_training_client"
python inspect_ai_wheel.py "fireworks_ai-1.2.16-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanServiceClient.create_training_client"
```

[PyPI · 1.2.15 · 2026-09-22](https://pypi.org/project/fireworks-ai/1.2.15/#files) · [PyPI · 1.2.16 · 2026-09-25](https://pypi.org/project/fireworks-ai/1.2.16/#files)

## A regression check for your project

Take a working 1.2.15 call to `create_training_client` and repeat it on 1.2.16 with the same arguments. Then pass `projection_head_dim` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.16.

[This month in AI](/ai/month/2026-09/)

## Reflections

`fireworks.training.sdk.client.FiretitanServiceClient.create_training_client` gained `projection_head_dim` with a default in 1.2.16. I would first replay the call used in 1.2.15, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_training_client` use when you omit `projection_head_dim` in 1.2.16? Which observable result would you compare with 1.2.15?

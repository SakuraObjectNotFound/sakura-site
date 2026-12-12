---
title: "comet-ml 3.58.8 · model_helpers.download_s3_model_asset adds the named parameter download_options"
description: "Comparing the 3.58.7 and 3.58.8 Python distributions reveals a change to model_helpers.download_s3_model_asset. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-08", "source": "https://pypi.org/project/comet-ml/3.58.8/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 comet-ml 的 3.58.7 和 3.58.8 两份 Python 发行文件，model_helpers.download_s3_model_asset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `comet_ml.api_objects.model.model_helpers.download_s3_model_asset` shows the following differences.

- New named parameters · `download_options`, `parts_pool`

## How to check the evidence

The comparison uses `comet_ml-3.58.7-py3-none-any.whl` and `comet_ml-3.58.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.7-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
python inspect_ai_wheel.py "comet_ml-3.58.8-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
```

[PyPI · 3.58.7 · 2026-09-24](https://pypi.org/project/comet-ml/3.58.7/#files) · [PyPI · 3.58.8 · 2026-10-08](https://pypi.org/project/comet-ml/3.58.8/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `download_options` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

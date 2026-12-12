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
updatedDate: 2026-12-12
---

## Comparing 3.58.7 with 3.58.8

Compare the signature of `comet_ml.api_objects.model.model_helpers.download_s3_model_asset` in 3.58.7 and 3.58.8. Start with the arguments your application passes by name.

- New named parameters · `download_options`, `parts_pool`

## Inspect both wheels

The comparison uses `comet_ml-3.58.7-py3-none-any.whl` and `comet_ml-3.58.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.7-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
python inspect_ai_wheel.py "comet_ml-3.58.8-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
```

[PyPI · 3.58.7 · 2026-09-24](https://pypi.org/project/comet-ml/3.58.7/#files) · [PyPI · 3.58.8 · 2026-10-08](https://pypi.org/project/comet-ml/3.58.8/#files)

## A regression check for your project

Take a working 3.58.7 call to `download_s3_model_asset` and repeat it on 3.58.8 with the same arguments. Then pass `download_options` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.58.8.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `download_options` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `download_s3_model_asset` use when you omit `download_options` in 3.58.8? Which observable result would you compare with 3.58.7?

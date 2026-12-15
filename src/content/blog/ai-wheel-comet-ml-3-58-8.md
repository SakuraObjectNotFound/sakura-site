---
title: "comet-ml 3.58.8 · model_helpers.download_s3_model_asset adds the named parameter download_options"
description: "Another named slot. Does your call actually need to fill it? model_helpers.download_s3_model_asset names download_options explicitly in comet-ml 3.58.8. The 3.58.7 signature leaves it off the list."
pubDate: 2026-10-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-08", "source": "https://pypi.org/project/comet-ml/3.58.8/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？model_helpers.download_s3_model_asset 在 comet-ml 3.58.8 明列了 download_options，3.58.7 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 3.58.7 with 3.58.8

Compare the signature of `comet_ml.api_objects.model.model_helpers.download_s3_model_asset` in 3.58.7 and 3.58.8. Start with the arguments your application passes by name.

- New named parameters · `download_options`, `parts_pool`

## Inspect both wheels

The comparison uses `comet_ml-3.58.7-py3-none-any.whl` and `comet_ml-3.58.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.7-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
python inspect_ai_wheel.py "comet_ml-3.58.8-py3-none-any.whl" "comet_ml.api_objects.model.model_helpers.download_s3_model_asset"
```

[PyPI · 3.58.7 · 2026-09-24](https://pypi.org/project/comet-ml/3.58.7/#files) · [PyPI · 3.58.8 · 2026-10-08](https://pypi.org/project/comet-ml/3.58.8/#files)

## A regression check for your project

Take a working 3.58.7 call to `download_s3_model_asset` and repeat it on 3.58.8 with the same arguments. Then pass `download_options` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.58.8.

[This month in AI](/ai/month/2026-10/)

## Reflections

`comet_ml.api_objects.model.model_helpers.download_s3_model_asset` gained `download_options` with a default in 3.58.8. I would first replay the call used in 3.58.7, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `comet_ml.api_objects.model.model_helpers.download_s3_model_asset`? What test would tell you whether it still controls `download_options` after the move from 3.58.7 to 3.58.8?

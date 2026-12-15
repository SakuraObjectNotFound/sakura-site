---
title: "cerebras-cloud-sdk 1.91.0 · ModelsResource.list adds the named parameter format"
description: "Give your editor’s completion list a second look. ModelsResource.list names format explicitly in cerebras-cloud-sdk 1.91.0. The 1.67.0 signature leaves it off the list."
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://pypi.org/project/cerebras-cloud-sdk/1.91.0/#files", "publisher": "cerebras-cloud-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "编辑器的补全名单可以多看一眼了。ModelsResource.list 在 cerebras-cloud-sdk 1.91.0 明列了 format，1.67.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.67.0 with 1.91.0

Compare the signature of `cerebras.cloud.sdk.resources.models.ModelsResource.list` in 1.67.0 and 1.91.0. Start with the arguments your application passes by name.

- New named parameters · `format`

## Inspect both wheels

The comparison uses `cerebras_cloud_sdk-1.67.0-py3-none-any.whl` and `cerebras_cloud_sdk-1.91.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cerebras_cloud_sdk-1.67.0-py3-none-any.whl" "cerebras.cloud.sdk.resources.models.ModelsResource.list"
python inspect_ai_wheel.py "cerebras_cloud_sdk-1.91.0-py3-none-any.whl" "cerebras.cloud.sdk.resources.models.ModelsResource.list"
```

[PyPI · 1.67.0 · 2026-01-29](https://pypi.org/project/cerebras-cloud-sdk/1.67.0/#files) · [PyPI · 1.91.0 · 2026-07-16](https://pypi.org/project/cerebras-cloud-sdk/1.91.0/#files)

## A regression check for your project

Take a working 1.67.0 call to `list` and repeat it on 1.91.0 with the same arguments. Then pass `format` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.91.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`cerebras.cloud.sdk.resources.models.ModelsResource.list` gained `format` with a default in 1.91.0. I would first replay the call used in 1.67.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `list` use when you omit `format` in 1.91.0? Which observable result would you compare with 1.67.0?

---
title: "tritonclient 2.68.0 · InferenceServerClient.load_model appears in the wheel"
description: "A comparison of tritonclient 2.67.0 and 2.68.0 locates a change at InferenceServerClient.load_model. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-28", "source": "https://pypi.org/project/tritonclient/2.68.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 tritonclient 2.67.0 与 2.68.0 的 Python 源文件，本次记录定位到 InferenceServerClient.load_model。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.67.0 with 2.68.0

The inspected source contains a definition for `tritonclient-2.68.0.data.purelib.tritonclient.grpc.aio.InferenceServerClient.load_model` in 2.68.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `model_name`, `headers`, `config`, `files`, `client_timeout`

Parameters with no declared default include `model_name`.

## Inspect both wheels

The comparison uses `tritonclient-2.67.0-py3-none-any.whl` and `tritonclient-2.68.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "tritonclient-2.67.0-py3-none-any.whl" "tritonclient-2.68.0.data.purelib.tritonclient.grpc.aio.InferenceServerClient.load_model"
python inspect_ai_wheel.py "tritonclient-2.68.0-py3-none-any.whl" "tritonclient-2.68.0.data.purelib.tritonclient.grpc.aio.InferenceServerClient.load_model"
```

[PyPI · 2.67.0 · 2026-03-27](https://pypi.org/project/tritonclient/2.67.0/#files) · [PyPI · 2.68.0 · 2026-04-28](https://pypi.org/project/tritonclient/2.68.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `load_model`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

The 2.68.0 source contains an async definition for `tritonclient-2.68.0.data.purelib.tritonclient.grpc.aio.InferenceServerClient.load_model`. The scan found none at that path in 2.67.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.67.0 and 2.68.0, where should it check whether `load_model` is available?

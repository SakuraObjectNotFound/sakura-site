---
title: "tritonclient 2.71.0 · Did the load_model parameters change?"
description: "The tritonclient 2.70.0 and 2.71.0 wheels both define load_model. Compare the same import path to see that the parameters and defaults agree."
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/tritonclient/2.71.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "tritonclient 2.70.0 和 2.71.0 都有 load_model。发行包目录包含版本号，用同一个 Python 模块名检查，两个版本的形参和默认值一致。"
updatedDate: "2026-12-26"
---

## One method in two wheels

Compare `tritonclient.grpc.aio.InferenceServerClient.load_model`. The wheel directory includes a version number. Use the import name in both commands so a directory change cannot make an existing method look new.

| Version | Source | Parameters |
| --- | --- | --- |
| 2.70.0 | `tritonclient-2.70.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |
| 2.71.0 | `tritonclient-2.71.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |

Both calls require `model_name`. The four optional arguments default to `None`.

```shell
python inspect_ai_wheel.py "tritonclient-2.70.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
python inspect_ai_wheel.py "tritonclient-2.71.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
```

[PyPI · 2.70.0 · 2026-06-26](https://pypi.org/project/tritonclient/2.70.0/#files) · [PyPI · 2.71.0 · 2026-07-29](https://pypi.org/project/tritonclient/2.71.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

I nearly wrote “No impact” on the upgrade ticket. This table tells me which arguments I can pass. To tell you how long loading a model takes, I’d need a clock.

## A question to consider

Both versions accept `files`. How much does the signature tell you about a request with an empty list of files?

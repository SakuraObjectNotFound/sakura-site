---
title: "tritonclient 2.66.0 · Did the load_model parameters change?"
description: "The tritonclient 2.65.0 and 2.66.0 wheels both define load_model. Compare the same import path to see that the parameters and defaults agree."
pubDate: 2026-03-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-02", "source": "https://pypi.org/project/tritonclient/2.66.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "tritonclient 2.65.0 和 2.66.0 都有 load_model。发行包目录包含版本号，用同一个 Python 模块名检查，两个版本的形参和默认值一致。"
updatedDate: "2026-12-26"
---

## One method in two wheels

Compare `tritonclient.grpc.aio.InferenceServerClient.load_model`. The wheel directory includes a version number. Use the import name in both commands so a directory change cannot make an existing method look new.

| Version | Source | Parameters |
| --- | --- | --- |
| 2.65.0 | `tritonclient-2.65.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |
| 2.66.0 | `tritonclient-2.66.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |

Both calls require `model_name`. The four optional arguments default to `None`.

```shell
python inspect_ai_wheel.py "tritonclient-2.65.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
python inspect_ai_wheel.py "tritonclient-2.66.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
```

[PyPI · 2.65.0 · 2026-02-03](https://pypi.org/project/tritonclient/2.65.0/#files) · [PyPI · 2.66.0 · 2026-03-02](https://pypi.org/project/tritonclient/2.66.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I circled the timeout at the end of the argument list. Then I went back for its default. Five familiar names tell me little about a call that leaves one out.

## A question to consider

Pass only the model name. What do the four remaining arguments receive, and can you infer how long the server will wait?

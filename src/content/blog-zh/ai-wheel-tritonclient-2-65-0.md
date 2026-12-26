---
title: "tritonclient 2.65.0 · load_model 的参数变了吗？"
description: "tritonclient 2.64.0 和 2.65.0 都有 load_model。发行包目录包含版本号，用同一个 Python 模块名检查，两个版本的形参和默认值一致。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-03", "source": "https://pypi.org/project/tritonclient/2.65.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: "2026-12-26"
---

## 同一个方法，两份发行包

比较 `tritonclient.grpc.aio.InferenceServerClient.load_model`。文件路径里有版本号，命令里只写导入名。把两个 wheel 的路径逐字比较，会把原本就有的方法误记为新增。

| 版本 | 源文件 | 形参 |
| --- | --- | --- |
| 2.64.0 | `tritonclient-2.64.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |
| 2.65.0 | `tritonclient-2.65.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |

两次都需要调用方传入 `model_name`。其余四个可选参数的默认值都是 `None`。

```shell
python inspect_ai_wheel.py "tritonclient-2.64.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
python inspect_ai_wheel.py "tritonclient-2.65.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
```

[PyPI · 2.64.0 · 2025-12-24](https://pypi.org/project/tritonclient/2.64.0/#files) · [PyPI · 2.65.0 · 2026-02-03](https://pypi.org/project/tritonclient/2.65.0/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我差点在升级记录里写上“新增”。两份文件的目录一开头就不同，往后读到方法名和那排参数，却一个字也没变。

## 思考

两次打印的第三行相同，能据此断定超时后的处理也相同吗？

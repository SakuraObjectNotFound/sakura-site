---
title: "tritonclient 2.66.0 · load_model 的参数变了吗？"
description: "tritonclient 2.65.0 和 2.66.0 都有 load_model。发行包目录包含版本号，用同一个 Python 模块名检查，两个版本的形参和默认值一致。"
pubDate: 2026-03-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-02", "source": "https://pypi.org/project/tritonclient/2.66.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: "2026-12-26"
---

## 同一个方法，两份发行包

比较 `tritonclient.grpc.aio.InferenceServerClient.load_model`。文件路径里有版本号，命令里只写导入名。把两个 wheel 的路径逐字比较，会把原本就有的方法误记为新增。

| 版本 | 源文件 | 形参 |
| --- | --- | --- |
| 2.65.0 | `tritonclient-2.65.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |
| 2.66.0 | `tritonclient-2.66.0.data/purelib/tritonclient/grpc/aio/__init__.py` | `self, model_name, headers=None, config=None, files=None, client_timeout=None` |

两次都需要调用方传入 `model_name`。其余四个可选参数的默认值都是 `None`。

```shell
python inspect_ai_wheel.py "tritonclient-2.65.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
python inspect_ai_wheel.py "tritonclient-2.66.0-py3-none-any.whl" "tritonclient.grpc.aio.InferenceServerClient.load_model"
```

[PyPI · 2.65.0 · 2026-02-03](https://pypi.org/project/tritonclient/2.65.0/#files) · [PyPI · 2.66.0 · 2026-03-02](https://pypi.org/project/tritonclient/2.66.0/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

一行参数看过去，五个名字都在。我先圈了最后那个超时参数，又回头看了一遍它的默认值。只记名字，最容易把忘了传值时的行为漏掉。

## 思考

调用时只传模型名，另外四个参数各自会收到什么？你能据此算出服务端会等几秒吗？

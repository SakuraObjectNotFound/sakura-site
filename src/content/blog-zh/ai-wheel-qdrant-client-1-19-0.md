---
title: "qdrant-client 1.19.0 · QdrantFastembedMixin.get_embedding_size 必填参数调整为包含 model_name"
description: "对照 qdrant-client 的 1.18.0 和 1.19.0 两份 Python 发行文件，QdrantFastembedMixin.get_embedding_size 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/qdrant-client/1.19.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.18.0 到 1.19.0 的变化

从 1.18.0 升到 1.19.0 时，先看 `qdrant_client.qdrant_fastembed.QdrantFastembedMixin.get_embedding_size` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增无默认值项 · `model_name`

## 对照发行文件

对照对象是 `qdrant_client-1.18.0-py3-none-any.whl` 与 `qdrant_client-1.19.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "qdrant_client-1.18.0-py3-none-any.whl" "qdrant_client.qdrant_fastembed.QdrantFastembedMixin.get_embedding_size"
python inspect_ai_wheel.py "qdrant_client-1.19.0-py3-none-any.whl" "qdrant_client.qdrant_fastembed.QdrantFastembedMixin.get_embedding_size"
```

[PyPI · 1.18.0 · 2026-05-11](https://pypi.org/project/qdrant-client/1.18.0/#files) · [PyPI · 1.19.0 · 2026-08-04](https://pypi.org/project/qdrant-client/1.19.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.18.0 上跑通过的 `get_embedding_size` 调用。把原参数按 1.19.0 的签名绑定一次，查清 `model_name` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在 `qdrant_client.qdrant_fastembed.QdrantFastembedMixin.get_embedding_size` 的测试里保留一次省略 `model_name` 的调用。1.18.0 的签名没有要求提供它，1.19.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `model_name`？如果拿不到这个值，调用 `get_embedding_size` 的流程应该在哪一步停下来？

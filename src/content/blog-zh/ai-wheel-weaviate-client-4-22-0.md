---
title: "weaviate-client 4.22.0 · Boost.blend 的新定义"
description: "逐项比对 weaviate-client 4.21.3 与 4.22.0 的 Python 源文件，本次记录定位到 Boost.blend。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/weaviate-client/4.22.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.21.3 到 4.22.0 的变化

在扫描到的源码中，`weaviate.collections.classes.grpc.Boost.blend` 的定义出现于 4.22.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`boosts`, `weight`, `depth`

其中没有默认值的形参为 `boosts`。

## 对照发行文件

对照对象是 `weaviate_client-4.21.3-py3-none-any.whl` 与 `weaviate_client-4.22.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weaviate_client-4.21.3-py3-none-any.whl" "weaviate.collections.classes.grpc.Boost.blend"
python inspect_ai_wheel.py "weaviate_client-4.22.0-py3-none-any.whl" "weaviate.collections.classes.grpc.Boost.blend"
```

[PyPI · 4.21.3 · 2026-06-02](https://pypi.org/project/weaviate-client/4.21.3/#files) · [PyPI · 4.22.0 · 2026-06-18](https://pypi.org/project/weaviate-client/4.22.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

在 4.22.0 的源码里，`weaviate.collections.classes.grpc.Boost.blend` 是同步定义。4.21.3 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 4.21.3 和 4.22.0，你会在哪一步检查 `blend` 是否可用？

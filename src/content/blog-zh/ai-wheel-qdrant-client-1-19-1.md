---
title: "qdrant-client 1.19.1 · sparse.copy_sparse_vector 的新定义"
description: "逐项比对 qdrant-client 1.19.0 与 1.19.1 的 Python 源文件，本次记录定位到 sparse.copy_sparse_vector。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/qdrant-client/1.19.1/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.19.0 到 1.19.1 的变化

在扫描到的源码中，`qdrant_client.local.sparse.copy_sparse_vector` 的定义出现于 1.19.1，另一份 wheel 中同一路径没有对应定义。

显式形参：`vector`

其中没有默认值的形参为 `vector`。

## 对照发行文件

对照对象是 `qdrant_client-1.19.0-py3-none-any.whl` 与 `qdrant_client-1.19.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "qdrant_client-1.19.0-py3-none-any.whl" "qdrant_client.local.sparse.copy_sparse_vector"
python inspect_ai_wheel.py "qdrant_client-1.19.1-py3-none-any.whl" "qdrant_client.local.sparse.copy_sparse_vector"
```

[PyPI · 1.19.0 · 2026-08-04](https://pypi.org/project/qdrant-client/1.19.0/#files) · [PyPI · 1.19.1 · 2026-09-16](https://pypi.org/project/qdrant-client/1.19.1/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `copy_sparse_vector`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

在 1.19.1 的源码里，`qdrant_client.local.sparse.copy_sparse_vector` 是同步定义。1.19.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.19.0 和 1.19.1，你会在哪一步检查 `copy_sparse_vector` 是否可用？

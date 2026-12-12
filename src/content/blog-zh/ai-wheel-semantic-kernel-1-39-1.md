---
title: "semantic-kernel 1.39.1 · OracleStore.list_collection_names 的新定义"
description: "逐项比对 semantic-kernel 1.39.0 与 1.39.1 的 Python 源文件，本次记录定位到 OracleStore.list_collection_names。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/semantic-kernel/1.39.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.39.0 到 1.39.1 的变化

在扫描到的源码中，`semantic_kernel.connectors.oracle.OracleStore.list_collection_names` 的定义出现于 1.39.1，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `semantic_kernel-1.39.0-py3-none-any.whl` 与 `semantic_kernel-1.39.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.39.0-py3-none-any.whl" "semantic_kernel.connectors.oracle.OracleStore.list_collection_names"
python inspect_ai_wheel.py "semantic_kernel-1.39.1-py3-none-any.whl" "semantic_kernel.connectors.oracle.OracleStore.list_collection_names"
```

[PyPI · 1.39.0 · 2025-11-26](https://pypi.org/project/semantic-kernel/1.39.0/#files) · [PyPI · 1.39.1 · 2026-01-15](https://pypi.org/project/semantic-kernel/1.39.1/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `list_collection_names`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 1.39.1 的源码里，`semantic_kernel.connectors.oracle.OracleStore.list_collection_names` 是异步定义。1.39.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.39.0 和 1.39.1，你会在哪一步检查 `list_collection_names` 是否可用？

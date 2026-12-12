---
title: "llama-stack 0.4.0 · VectorStoresRoutingTable.openai_create_vector_store_file_batch 增加显式参数 params"
description: "对照 llama-stack 的 0.3.5 和 0.4.0 两份 Python 发行文件，VectorStoresRoutingTable.openai_create_vector_store_file_batch 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-06", "source": "https://pypi.org/project/llama-stack/0.4.0/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.5 到 0.4.0 的变化

从 0.3.5 升到 0.4.0 时，先看 `llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `params`
- 旧版单有的形参 · `file_ids`, `attributes`, `chunking_strategy`
- 新增无默认值项 · `params`
- 旧版单有的无默认值项 · `file_ids`

## 对照发行文件

对照对象是 `llama_stack-0.3.5-py3-none-any.whl` 与 `llama_stack-0.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_stack-0.3.5-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch"
python inspect_ai_wheel.py "llama_stack-0.4.0-py3-none-any.whl" "llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch"
```

[PyPI · 0.3.5 · 2025-12-15](https://pypi.org/project/llama-stack/0.3.5/#files) · [PyPI · 0.4.0 · 2026-01-06](https://pypi.org/project/llama-stack/0.4.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.3.5 上跑通过的 `openai_create_vector_store_file_batch` 调用。把原参数按 0.4.0 的签名绑定一次，查清 `params` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch` 在 0.4.0 要求提供 `params`，而 0.3.5 里的 `file_ids` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `llama_stack.core.routing_tables.vector_stores.VectorStoresRoutingTable.openai_create_vector_store_file_batch` 的参数？从 0.3.5 升到 0.4.0 后，怎样用一次测试查明 `params` 是否仍由这一层决定？

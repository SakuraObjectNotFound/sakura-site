---
title: "haystack-ai 3.1.0 · InMemoryDocumentStore.get_metadata_field_unique_values 增加显式参数 from_"
description: "对照 haystack-ai 的 3.0.0 和 3.1.0 两份 Python 发行文件，InMemoryDocumentStore.get_metadata_field_unique_values 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/haystack-ai/3.1.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.0.0 到 3.1.0 的变化

从 3.0.0 升到 3.1.0 时，先看 `haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `from_`, `size`, `filters`

## 对照发行文件

对照对象是 `haystack_ai-3.0.0-py3-none-any.whl` 与 `haystack_ai-3.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "haystack_ai-3.0.0-py3-none-any.whl" "haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values"
python inspect_ai_wheel.py "haystack_ai-3.1.0-py3-none-any.whl" "haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values"
```

[PyPI · 3.0.0 · 2026-07-20](https://pypi.org/project/haystack-ai/3.0.0/#files) · [PyPI · 3.1.0 · 2026-08-24](https://pypi.org/project/haystack-ai/3.1.0/#files)

## 在项目里做一次回归测试

保留一条在 3.0.0 下通过的 `get_metadata_field_unique_values` 调用，原样放到 3.1.0 里跑一遍。再按新签名给 `from_` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values` 在 3.1.0 新增了 `from_`，并给它留了默认值。我的第一条测试会沿用 3.0.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `haystack.document_stores.in_memory.document_store.InMemoryDocumentStore.get_metadata_field_unique_values` 的参数？从 3.0.0 升到 3.1.0 后，怎样用一次测试查明 `from_` 是否仍由这一层决定？

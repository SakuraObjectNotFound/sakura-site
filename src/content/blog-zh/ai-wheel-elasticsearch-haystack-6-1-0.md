---
title: "elasticsearch-haystack 6.1.0 · ElasticsearchInferenceHybridRetriever.run_async 的新定义"
description: "逐项比对 elasticsearch-haystack 6.0.0 与 6.1.0 的 Python 源文件，本次记录定位到 ElasticsearchInferenceHybridRetriever.run_async。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-04", "source": "https://pypi.org/project/elasticsearch-haystack/6.1.0/#files", "publisher": "elasticsearch-haystack · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 6.0.0 到 6.1.0 的变化

在扫描到的源码中，`haystack_integrations.components.retrievers.elasticsearch.inference_hybrid_retriever.ElasticsearchInferenceHybridRetriever.run_async` 的定义出现于 6.1.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`query`, `filters`, `top_k`

其中没有默认值的形参为 `query`。

## 对照发行文件

对照对象是 `elasticsearch_haystack-6.0.0-py3-none-any.whl` 与 `elasticsearch_haystack-6.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "elasticsearch_haystack-6.0.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.inference_hybrid_retriever.ElasticsearchInferenceHybridRetriever.run_async"
python inspect_ai_wheel.py "elasticsearch_haystack-6.1.0-py3-none-any.whl" "haystack_integrations.components.retrievers.elasticsearch.inference_hybrid_retriever.ElasticsearchInferenceHybridRetriever.run_async"
```

[PyPI · 6.0.0 · 2026-04-22](https://pypi.org/project/elasticsearch-haystack/6.0.0/#files) · [PyPI · 6.1.0 · 2026-05-04](https://pypi.org/project/elasticsearch-haystack/6.1.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `run_async`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会先查应用里谁引用了 `run_async`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 6.0.0 和 6.1.0，你会在哪一步检查 `run_async` 是否可用？

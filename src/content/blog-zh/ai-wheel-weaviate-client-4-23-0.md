---
title: "weaviate-client 4.23.0 · GenerativeConfig.deepseek 的新定义"
description: "逐项比对 weaviate-client 4.22.0 与 4.23.0 的 Python 源文件，本次记录定位到 GenerativeConfig.deepseek。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/weaviate-client/4.23.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.22.0 到 4.23.0 的变化

在扫描到的源码中，`weaviate.collections.classes.generative.GenerativeConfig.deepseek` 的定义出现于 4.23.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`base_url`, `model`, `temperature`, `max_tokens`, `frequency_penalty`, `presence_penalty`, `top_p`, `stop`

## 对照发行文件

对照对象是 `weaviate_client-4.22.0-py3-none-any.whl` 与 `weaviate_client-4.23.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weaviate_client-4.22.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.deepseek"
python inspect_ai_wheel.py "weaviate_client-4.23.0-py3-none-any.whl" "weaviate.collections.classes.generative.GenerativeConfig.deepseek"
```

[PyPI · 4.22.0 · 2026-06-18](https://pypi.org/project/weaviate-client/4.22.0/#files) · [PyPI · 4.23.0 · 2026-08-13](https://pypi.org/project/weaviate-client/4.23.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `deepseek`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

在 4.23.0 的源码里，`weaviate.collections.classes.generative.GenerativeConfig.deepseek` 是同步定义。4.22.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 4.22.0 和 4.23.0，你会在哪一步检查 `deepseek` 是否可用？

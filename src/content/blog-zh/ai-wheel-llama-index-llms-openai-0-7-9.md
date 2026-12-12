---
title: "llama-index-llms-openai 0.7.9 · utils.get_openai_reasoning_content 的新定义"
description: "逐项比对 llama-index-llms-openai 0.7.8 与 0.7.9 的 Python 源文件，本次记录定位到 utils.get_openai_reasoning_content。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/llama-index-llms-openai/0.7.9/#files", "publisher": "llama-index-llms-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.7.8 到 0.7.9 的变化

在扫描到的源码中，`llama_index.llms.openai.utils.get_openai_reasoning_content` 的定义出现于 0.7.9，另一份 wheel 中同一路径没有对应定义。

显式形参：`message`

其中没有默认值的形参为 `message`。

## 对照发行文件

对照对象是 `llama_index_llms_openai-0.7.8-py3-none-any.whl` 与 `llama_index_llms_openai-0.7.9-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_index_llms_openai-0.7.8-py3-none-any.whl" "llama_index.llms.openai.utils.get_openai_reasoning_content"
python inspect_ai_wheel.py "llama_index_llms_openai-0.7.9-py3-none-any.whl" "llama_index.llms.openai.utils.get_openai_reasoning_content"
```

[PyPI · 0.7.8 · 2026-05-08](https://pypi.org/project/llama-index-llms-openai/0.7.8/#files) · [PyPI · 0.7.9 · 2026-05-29](https://pypi.org/project/llama-index-llms-openai/0.7.9/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

在 0.7.9 的源码里，`llama_index.llms.openai.utils.get_openai_reasoning_content` 是同步定义。0.7.8 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.7.8 和 0.7.9，你会在哪一步检查 `get_openai_reasoning_content` 是否可用？

---
title: "cohere 7.0.6 · V2Client.prompt 的新定义"
description: "逐项比对 cohere 7.0.5 与 7.0.6 的 Python 源文件，本次记录定位到 V2Client.prompt。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/cohere/7.0.6/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 7.0.5 到 7.0.6 的变化

在扫描到的源码中，`cohere.v2.client.V2Client.prompt` 的定义出现于 7.0.6，另一份 wheel 中同一路径没有对应定义。

显式形参：`model`, `messages`, `stream`, `tools`, `strict_tools`, `documents`, `citation_options`, `response_format`, `safety_mode`, `max_tokens`, `stop_sequences`, `temperature`, `seed`, `frequency_penalty`, `presence_penalty`, `k`, `p`, `logprobs`, `tool_choice`, `thinking`, `priority`, `request_options`

其中没有默认值的形参为 `model`, `messages`。

## 对照发行文件

对照对象是 `cohere-7.0.5-py3-none-any.whl` 与 `cohere-7.0.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "cohere-7.0.5-py3-none-any.whl" "cohere.v2.client.V2Client.prompt"
python inspect_ai_wheel.py "cohere-7.0.6-py3-none-any.whl" "cohere.v2.client.V2Client.prompt"
```

[PyPI · 7.0.5 · 2026-06-29](https://pypi.org/project/cohere/7.0.5/#files) · [PyPI · 7.0.6 · 2026-07-20](https://pypi.org/project/cohere/7.0.6/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `prompt`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

在 7.0.6 的源码里，`cohere.v2.client.V2Client.prompt` 是同步定义。7.0.5 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 7.0.5 和 7.0.6，你会在哪一步检查 `prompt` 是否可用？

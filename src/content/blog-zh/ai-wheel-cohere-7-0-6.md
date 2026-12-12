---
title: "cohere 7.0.6 · V2Client.prompt 的新定义"
description: "逐项比对 cohere 7.0.5 与 7.0.6 的 Python 源文件，本次记录定位到 V2Client.prompt。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/cohere/7.0.6/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`cohere.v2.client.V2Client.prompt` 的定义出现于 7.0.6，另一份 wheel 中同一路径没有对应定义。

显式形参：`model`, `messages`, `stream`, `tools`, `strict_tools`, `documents`, `citation_options`, `response_format`, `safety_mode`, `max_tokens`, `stop_sequences`, `temperature`, `seed`, `frequency_penalty`, `presence_penalty`, `k`, `p`, `logprobs`, `tool_choice`, `thinking`, `priority`, `request_options`

其中没有默认值的形参为 `model`, `messages`.

## 如何复核

对照对象是 `cohere-7.0.5-py3-none-any.whl` 与 `cohere-7.0.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "cohere-7.0.5-py3-none-any.whl" "cohere.v2.client.V2Client.prompt"
python inspect_ai_wheel.py "cohere-7.0.6-py3-none-any.whl" "cohere.v2.client.V2Client.prompt"
```

[PyPI · 7.0.5 · 2026-06-29](https://pypi.org/project/cohere/7.0.5/#files) · [PyPI · 7.0.6 · 2026-07-20](https://pypi.org/project/cohere/7.0.6/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会先查应用里谁引用了 `prompt`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？

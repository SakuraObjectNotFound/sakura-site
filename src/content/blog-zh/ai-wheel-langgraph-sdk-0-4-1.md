---
title: "langgraph-sdk 0.4.1 · MessagesDecoder.feed 的新定义"
description: "逐项比对 langgraph-sdk 0.4.0 与 0.4.1 的 Python 源文件，本次记录定位到 MessagesDecoder.feed。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-01", "source": "https://pypi.org/project/langgraph-sdk/0.4.1/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.0 到 0.4.1 的变化

在扫描到的源码中，`langgraph_sdk.stream.decoders.MessagesDecoder.feed` 的定义出现于 0.4.1，另一份 wheel 中同一路径没有对应定义。

显式形参：`event`

其中没有默认值的形参为 `event`。

## 对照发行文件

对照对象是 `langgraph_sdk-0.4.0-py3-none-any.whl` 与 `langgraph_sdk-0.4.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.4.0-py3-none-any.whl" "langgraph_sdk.stream.decoders.MessagesDecoder.feed"
python inspect_ai_wheel.py "langgraph_sdk-0.4.1-py3-none-any.whl" "langgraph_sdk.stream.decoders.MessagesDecoder.feed"
```

[PyPI · 0.4.0 · 2026-05-28](https://pypi.org/project/langgraph-sdk/0.4.0/#files) · [PyPI · 0.4.1 · 2026-06-01](https://pypi.org/project/langgraph-sdk/0.4.1/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `feed`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

在 0.4.1 的源码里，`langgraph_sdk.stream.decoders.MessagesDecoder.feed` 是同步定义。0.4.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.4.0 和 0.4.1，你会在哪一步检查 `feed` 是否可用？

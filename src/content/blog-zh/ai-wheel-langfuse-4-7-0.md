---
title: "langfuse 4.7.0 · AsyncHttpClient.stream 增加显式参数 force_multipart"
description: "对照 langfuse 的 3.15.0 和 4.7.0 两份 Python 发行文件，AsyncHttpClient.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-27", "source": "https://pypi.org/project/langfuse/4.7.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `langfuse.api.core.http_client.AsyncHttpClient.stream` 的定义位置，可以看到这些差异。

- 新增形参 · `force_multipart`

## 如何复核

对照对象是 `langfuse-3.15.0-py3-none-any.whl` 与 `langfuse-4.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langfuse-3.15.0-py3-none-any.whl" "langfuse.api.core.http_client.AsyncHttpClient.stream"
python inspect_ai_wheel.py "langfuse-4.7.0-py3-none-any.whl" "langfuse.api.core.http_client.AsyncHttpClient.stream"
```

[PyPI · 3.15.0 · 2026-05-21](https://pypi.org/project/langfuse/3.15.0/#files) · [PyPI · 4.7.0 · 2026-05-27](https://pypi.org/project/langfuse/4.7.0/#files)

## 留给应用的一项回归练习

用一句分三段返回的短答，分别记录第一个片段、结束信号和拼接后的全文。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `force_multipart` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果最后一段抵达而结束标志缺失，消费方怎样知道是否已经完成？

---
title: "arize-phoenix-client 2.1.0 · Spans.get_spans 增加显式参数 name"
description: "对照 arize-phoenix-client 的 2.0.1 和 2.1.0 两份 Python 发行文件，Spans.get_spans 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/arize-phoenix-client/2.1.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `phoenix.client.resources.spans.Spans.get_spans` 的定义位置，可以看到这些差异。

- 新增形参 · `name`, `span_kind`, `status_code`

## 如何复核

对照对象是 `arize_phoenix_client-2.0.1-py3-none-any.whl` 与 `arize_phoenix_client-2.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.0.1-py3-none-any.whl" "phoenix.client.resources.spans.Spans.get_spans"
python inspect_ai_wheel.py "arize_phoenix_client-2.1.0-py3-none-any.whl" "phoenix.client.resources.spans.Spans.get_spans"
```

[PyPI · 2.0.1 · 2026-03-14](https://pypi.org/project/arize-phoenix-client/2.0.1/#files) · [PyPI · 2.1.0 · 2026-03-18](https://pypi.org/project/arize-phoenix-client/2.1.0/#files)

## 留给应用的一项回归练习

准备空结果与两页结果各一份，在本地样例里记录返回条数、次序以及终止条件。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `name` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

第二页没有记录时，调用方用哪个信号决定结束？

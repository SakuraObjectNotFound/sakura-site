---
title: "trulens-core 2.7.0 · Metric.on_prompt 的新定义"
description: "逐项比对 trulens-core 2.6.0 与 2.7.0 的 Python 源文件，本次记录定位到 Metric.on_prompt。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/trulens-core/2.7.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`trulens.core.metric.metric.Metric.on_prompt` 的定义出现于 2.7.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`arg`

## 如何复核

对照对象是 `trulens_core-2.6.0-py3-none-any.whl` 与 `trulens_core-2.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "trulens_core-2.6.0-py3-none-any.whl" "trulens.core.metric.metric.Metric.on_prompt"
python inspect_ai_wheel.py "trulens_core-2.7.0-py3-none-any.whl" "trulens.core.metric.metric.Metric.on_prompt"
```

[PyPI · 2.6.0 · 2026-02-03](https://pypi.org/project/trulens-core/2.6.0/#files) · [PyPI · 2.7.0 · 2026-02-19](https://pypi.org/project/trulens-core/2.7.0/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会先查应用里谁引用了 `on_prompt`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？

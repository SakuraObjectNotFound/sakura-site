---
title: "weave 0.52.43 · llm_completion.lite_llm_completion 移除显式参数 return_type"
description: "对照 weave 的 0.52.42 和 0.52.43 两份 Python 发行文件，llm_completion.lite_llm_completion 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/weave/0.52.43/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `weave.trace_server.llm_completion.lite_llm_completion` 的定义位置，可以看到这些差异。

- 旧版单有的形参 · `return_type`

## 如何复核

对照对象是 `weave-0.52.42-py3-none-any.whl` 与 `weave-0.52.43-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weave-0.52.42-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
python inspect_ai_wheel.py "weave-0.52.43-py3-none-any.whl" "weave.trace_server.llm_completion.lite_llm_completion"
```

[PyPI · 0.52.42 · 2026-06-02](https://pypi.org/project/weave/0.52.42/#files) · [PyPI · 0.52.43 · 2026-06-15](https://pypi.org/project/weave/0.52.43/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `return_type` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？

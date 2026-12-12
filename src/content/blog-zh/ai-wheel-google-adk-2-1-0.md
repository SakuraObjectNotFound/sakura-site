---
title: "google-adk 2.1.0 · tracing.trace_tool_call 增加显式参数 error_type"
description: "对照 google-adk 的 1.34.1 和 2.1.0 两份 Python 发行文件，tracing.trace_tool_call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-23", "source": "https://pypi.org/project/google-adk/2.1.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `google.adk.telemetry.tracing.trace_tool_call` 的定义位置，可以看到这些差异。

- 新增形参 · `error_type`

## 如何复核

对照对象是 `google_adk-1.34.1-py3-none-any.whl` 与 `google_adk-2.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "google_adk-1.34.1-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
python inspect_ai_wheel.py "google_adk-2.1.0-py3-none-any.whl" "google.adk.telemetry.tracing.trace_tool_call"
```

[PyPI · 1.34.1 · 2026-05-22](https://pypi.org/project/google-adk/1.34.1/#files) · [PyPI · 2.1.0 · 2026-05-23](https://pypi.org/project/google-adk/2.1.0/#files)

## 留给应用的一项回归练习

准备一个本地演示任务，分别保留输入、一次中间交付和完成状态；重新运行时比较三个检查点。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `error_type` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果任务只完成前半段，哪个检查点足以确定可从哪里恢复？

---
title: "google-adk 2.13.0 · EvaluationGenerator.convert_events_to_eval_invocations 增加显式参数 model_durations_per_invocation"
description: "对照 google-adk 的 2.12.0 和 2.13.0 两份 Python 发行文件，EvaluationGenerator.convert_events_to_eval_invocations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-23", "source": "https://pypi.org/project/google-adk/2.13.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations` 的定义位置，可以看到这些差异。

- 新增形参 · `model_durations_per_invocation`, `tool_durations_per_invocation`

## 如何复核

对照对象是 `google_adk-2.12.0-py3-none-any.whl` 与 `google_adk-2.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "google_adk-2.12.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
python inspect_ai_wheel.py "google_adk-2.13.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
```

[PyPI · 2.12.0 · 2026-10-13](https://pypi.org/project/google-adk/2.12.0/#files) · [PyPI · 2.13.0 · 2026-10-23](https://pypi.org/project/google-adk/2.13.0/#files)

## 留给应用的一项回归练习

用一句分三段返回的短答，分别记录第一个片段、结束信号和拼接后的全文。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `model_durations_per_invocation` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果最后一段抵达而结束标志缺失，消费方怎样知道是否已经完成？

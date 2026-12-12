---
title: "instructor 1.15.3 · ResponseSchema.parse_tools 的新定义"
description: "逐项比对 instructor 1.15.1 与 1.15.3 的 Python 源文件，本次记录定位到 ResponseSchema.parse_tools。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/instructor/1.15.3/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`instructor.v2.core.function_calls.ResponseSchema.parse_tools` 的定义出现于 1.15.3，另一份 wheel 中同一路径没有对应定义。

显式形参：`completion`, `validation_context`, `strict`

其中没有默认值的形参为 `completion`.

## 如何复核

对照对象是 `instructor-1.15.1-py3-none-any.whl` 与 `instructor-1.15.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "instructor-1.15.1-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
python inspect_ai_wheel.py "instructor-1.15.3-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
```

[PyPI · 1.15.1 · 2026-04-03](https://pypi.org/project/instructor/1.15.1/#files) · [PyPI · 1.15.3 · 2026-06-15](https://pypi.org/project/instructor/1.15.3/#files)

## 留给应用的一项回归练习

准备一个本地演示任务，分别保留输入、一次中间交付和完成状态；重新运行时比较三个检查点。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会先查应用里谁引用了 `parse_tools`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

如果任务只完成前半段，哪个检查点足以确定可从哪里恢复？

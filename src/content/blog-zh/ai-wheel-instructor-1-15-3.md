---
title: "instructor 1.15.3 · ResponseSchema.parse_tools 的新定义"
description: "逐项比对 instructor 1.15.1 与 1.15.3 的 Python 源文件，本次记录定位到 ResponseSchema.parse_tools。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/instructor/1.15.3/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.1 到 1.15.3 的变化

在扫描到的源码中，`instructor.v2.core.function_calls.ResponseSchema.parse_tools` 的定义出现于 1.15.3，另一份 wheel 中同一路径没有对应定义。

显式形参：`completion`, `validation_context`, `strict`

其中没有默认值的形参为 `completion`。

## 对照发行文件

对照对象是 `instructor-1.15.1-py3-none-any.whl` 与 `instructor-1.15.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "instructor-1.15.1-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
python inspect_ai_wheel.py "instructor-1.15.3-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
```

[PyPI · 1.15.1 · 2026-04-03](https://pypi.org/project/instructor/1.15.1/#files) · [PyPI · 1.15.3 · 2026-06-15](https://pypi.org/project/instructor/1.15.3/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `parse_tools`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

在 1.15.3 的源码里，`instructor.v2.core.function_calls.ResponseSchema.parse_tools` 是同步定义。1.15.1 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.15.1 和 1.15.3，你会在哪一步检查 `parse_tools` 是否可用？

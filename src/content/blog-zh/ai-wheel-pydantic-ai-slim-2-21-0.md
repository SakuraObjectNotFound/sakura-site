---
title: "pydantic-ai-slim 2.21.0 · UsageLimits.check_per_request_input_tokens 的新定义"
description: "逐项比对 pydantic-ai-slim 2.20.0 与 2.21.0 的 Python 源文件，本次记录定位到 UsageLimits.check_per_request_input_tokens。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/pydantic-ai-slim/2.21.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`pydantic_ai.usage.UsageLimits.check_per_request_input_tokens` 的定义出现于 2.21.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`request_input_tokens`

其中没有默认值的形参为 `request_input_tokens`.

## 如何复核

对照对象是 `pydantic_ai_slim-2.20.0-py3-none-any.whl` 与 `pydantic_ai_slim-2.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-2.20.0-py3-none-any.whl" "pydantic_ai.usage.UsageLimits.check_per_request_input_tokens"
python inspect_ai_wheel.py "pydantic_ai_slim-2.21.0-py3-none-any.whl" "pydantic_ai.usage.UsageLimits.check_per_request_input_tokens"
```

[PyPI · 2.20.0 · 2026-07-29](https://pypi.org/project/pydantic-ai-slim/2.20.0/#files) · [PyPI · 2.21.0 · 2026-07-30](https://pypi.org/project/pydantic-ai-slim/2.21.0/#files)

## 留给应用的一项回归练习

给同一输入保留空字符串、带重音字符和末尾有空格三个变体，比较长度以及一次完整往返后的值。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会先查应用里谁引用了 `check_per_request_input_tokens`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

哪个样例最容易在展示时看起来相同，却在逐字符比较时有差别？

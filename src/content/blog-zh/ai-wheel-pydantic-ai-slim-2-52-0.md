---
title: "pydantic-ai-slim 2.52.0 · x_search.x_search_tool 必填参数调整为包含 native_tool"
description: "对照 pydantic-ai-slim 的 1.107.7 和 2.52.0 两份 Python 发行文件，x_search.x_search_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-ai-slim/2.52.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `pydantic_ai.common_tools.x_search.x_search_tool` 的定义位置，可以看到这些差异。

- 新增无默认值项 · `native_tool`

## 如何复核

对照对象是 `pydantic_ai_slim-1.107.7-py3-none-any.whl` 与 `pydantic_ai_slim-2.52.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.107.7-py3-none-any.whl" "pydantic_ai.common_tools.x_search.x_search_tool"
python inspect_ai_wheel.py "pydantic_ai_slim-2.52.0-py3-none-any.whl" "pydantic_ai.common_tools.x_search.x_search_tool"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-ai-slim/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-ai-slim/2.52.0/#files)

## 留给应用的一项回归练习

用两个近义问题查同一份三段文字，保留每个问题返回的条目编号与顺序。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `native_tool` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个问题命中同一份材料时，哪一项结果仍可能不同？

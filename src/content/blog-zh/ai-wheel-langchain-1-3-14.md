---
title: "langchain 1.3.14 · ToolErrorMiddleware.wrap_tool_call 的新定义"
description: "逐项比对 langchain 1.3.13 与 1.3.14 的 Python 源文件，本次记录定位到 ToolErrorMiddleware.wrap_tool_call。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://pypi.org/project/langchain/1.3.14/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.3.13 到 1.3.14 的变化

在扫描到的源码中，`langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call` 的定义出现于 1.3.14，另一份 wheel 中同一路径没有对应定义。

显式形参：`request`, `handler`

其中没有默认值的形参为 `request`, `handler`。

## 对照发行文件

对照对象是 `langchain-1.3.13-py3-none-any.whl` 与 `langchain-1.3.14-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain-1.3.13-py3-none-any.whl" "langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call"
python inspect_ai_wheel.py "langchain-1.3.14-py3-none-any.whl" "langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call"
```

[PyPI · 1.3.13 · 2026-07-10](https://pypi.org/project/langchain/1.3.13/#files) · [PyPI · 1.3.14 · 2026-07-16](https://pypi.org/project/langchain/1.3.14/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `wrap_tool_call`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

在 1.3.14 的源码里，`langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call` 是同步定义。1.3.13 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.3.13 和 1.3.14，你会在哪一步检查 `wrap_tool_call` 是否可用？

---
title: "pydantic-graph 2.0.0 · Graph.run_sync 的新定义"
description: "逐项比对 pydantic-graph 1.107.0 与 2.0.0 的 Python 源文件，本次记录定位到 Graph.run_sync。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/pydantic-graph/2.0.0/#files", "publisher": "pydantic-graph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.107.0 到 2.0.0 的变化

在扫描到的源码中，`pydantic_graph.graph_builder.Graph.run_sync` 的定义出现于 2.0.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`state`, `deps`, `inputs`, `span`, `infer_name`

## 对照发行文件

对照对象是 `pydantic_graph-1.107.0-py3-none-any.whl` 与 `pydantic_graph-2.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pydantic_graph-1.107.0-py3-none-any.whl" "pydantic_graph.graph_builder.Graph.run_sync"
python inspect_ai_wheel.py "pydantic_graph-2.0.0-py3-none-any.whl" "pydantic_graph.graph_builder.Graph.run_sync"
```

[PyPI · 1.107.0 · 2026-06-10](https://pypi.org/project/pydantic-graph/1.107.0/#files) · [PyPI · 2.0.0 · 2026-06-23](https://pypi.org/project/pydantic-graph/2.0.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `run_sync`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

在 2.0.0 的源码里，`pydantic_graph.graph_builder.Graph.run_sync` 是同步定义。1.107.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.107.0 和 2.0.0，你会在哪一步检查 `run_sync` 是否可用？

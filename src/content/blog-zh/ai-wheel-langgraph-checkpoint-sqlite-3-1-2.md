---
title: "langgraph-checkpoint-sqlite 3.1.2 · utils.load_pending_writes 的新定义"
description: "逐项比对 langgraph-checkpoint-sqlite 3.1.1 与 3.1.2 的 Python 源文件，本次记录定位到 utils.load_pending_writes。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-10-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-12", "source": "https://pypi.org/project/langgraph-checkpoint-sqlite/3.1.2/#files", "publisher": "langgraph-checkpoint-sqlite · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.1 到 3.1.2 的变化

在扫描到的源码中，`langgraph.checkpoint.sqlite.utils.load_pending_writes` 的定义出现于 3.1.2，另一份 wheel 中同一路径没有对应定义。

显式形参：`rows`, `serde`

其中没有默认值的形参为 `rows`, `serde`。

## 对照发行文件

对照对象是 `langgraph_checkpoint_sqlite-3.1.1-py3-none-any.whl` 与 `langgraph_checkpoint_sqlite-3.1.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.1.1-py3-none-any.whl" "langgraph.checkpoint.sqlite.utils.load_pending_writes"
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.1.2-py3-none-any.whl" "langgraph.checkpoint.sqlite.utils.load_pending_writes"
```

[PyPI · 3.1.1 · 2026-07-30](https://pypi.org/project/langgraph-checkpoint-sqlite/3.1.1/#files) · [PyPI · 3.1.2 · 2026-10-12](https://pypi.org/project/langgraph-checkpoint-sqlite/3.1.2/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `load_pending_writes`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

在 3.1.2 的源码里，`langgraph.checkpoint.sqlite.utils.load_pending_writes` 是同步定义。3.1.1 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 3.1.1 和 3.1.2，你会在哪一步检查 `load_pending_writes` 是否可用？

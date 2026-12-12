---
title: "langgraph-checkpoint 4.0.1 · BaseCheckpointSaver.with_allowlist 的新定义"
description: "逐项比对 langgraph-checkpoint 4.0.0 与 4.0.1 的 Python 源文件，本次记录定位到 BaseCheckpointSaver.with_allowlist。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-02-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-27", "source": "https://pypi.org/project/langgraph-checkpoint/4.0.1/#files", "publisher": "langgraph-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.0.0 到 4.0.1 的变化

在扫描到的源码中，`langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist` 的定义出现于 4.0.1，另一份 wheel 中同一路径没有对应定义。

显式形参：`extra_allowlist`

其中没有默认值的形参为 `extra_allowlist`。

## 对照发行文件

对照对象是 `langgraph_checkpoint-4.0.0-py3-none-any.whl` 与 `langgraph_checkpoint-4.0.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_checkpoint-4.0.0-py3-none-any.whl" "langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist"
python inspect_ai_wheel.py "langgraph_checkpoint-4.0.1-py3-none-any.whl" "langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist"
```

[PyPI · 4.0.0 · 2026-01-12](https://pypi.org/project/langgraph-checkpoint/4.0.0/#files) · [PyPI · 4.0.1 · 2026-02-27](https://pypi.org/project/langgraph-checkpoint/4.0.1/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `with_allowlist`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

在 4.0.1 的源码里，`langgraph.checkpoint.base.BaseCheckpointSaver.with_allowlist` 是同步定义。4.0.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 4.0.0 和 4.0.1，你会在哪一步检查 `with_allowlist` 是否可用？

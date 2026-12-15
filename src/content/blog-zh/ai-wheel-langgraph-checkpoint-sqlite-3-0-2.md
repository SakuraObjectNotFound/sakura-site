---
title: "langgraph-checkpoint-sqlite 3.0.2 · langgraph-checkpoint 的依赖声明有变化"
description: "谁把它带进环境的？先翻发行包的直接依赖。langgraph-checkpoint-sqlite 3.0.1 → 3.0.2，langgraph-checkpoint 的声明从「<4.0.0,>=3」变为「<5.0.0,>=3」。"
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/langgraph-checkpoint-sqlite/3.0.2/#files", "publisher": "langgraph-checkpoint-sqlite · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.0.1 到 3.0.2 的变化

先在部署用的锁文件里找到 `langgraph-checkpoint`，记下实际锁定的版本，再对照 3.0.1 和 3.0.2 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | langgraph-checkpoint 的声明 |
|---|---|
| 3.0.1 | `<4.0.0,>=3` |
| 3.0.2 | `<5.0.0,>=3` |

## 对照发行文件

对照对象是 `langgraph_checkpoint_sqlite-3.0.1-py3-none-any.whl` 与 `langgraph_checkpoint_sqlite-3.0.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.0.1-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.0.2-py3-none-any.whl"
```

[PyPI · 3.0.1 · 2025-12-09](https://pypi.org/project/langgraph-checkpoint-sqlite/3.0.1/#files) · [PyPI · 3.0.2 · 2026-01-12](https://pypi.org/project/langgraph-checkpoint-sqlite/3.0.2/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

取 `langgraph-checkpoint 4` 作为边界样本。它符合 `langgraph-checkpoint-sqlite 3.0.2` 的版本约束，却落在 3.0.1 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langgraph-checkpoint-sqlite 3.0.2` 的环境中，实际锁定的 `langgraph-checkpoint` 版本同时符合 `<4.0.0,>=3` 和 `<5.0.0,>=3` 吗？如果需要回滚，哪一项会先阻止它？

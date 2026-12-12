---
title: "langgraph-prebuilt 1.0.6 · langgraph-checkpoint 的依赖声明有变化"
description: "对照 langgraph-prebuilt 1.0.5 与 1.0.6 的发行元数据，检查 langgraph-checkpoint 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/langgraph-prebuilt/1.0.6/#files", "publisher": "langgraph-prebuilt · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.5 到 1.0.6 的变化

先在部署用的锁文件里找到 `langgraph-checkpoint`，记下实际锁定的版本，再对照 1.0.5 和 1.0.6 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | langgraph-checkpoint 的声明 |
|---|---|
| 1.0.5 | `<4.0.0,>=2.1.0` |
| 1.0.6 | `<5.0.0,>=2.1.0` |

## 对照发行文件

对照对象是 `langgraph_prebuilt-1.0.5-py3-none-any.whl` 与 `langgraph_prebuilt-1.0.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_prebuilt-1.0.5-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_prebuilt-1.0.6-py3-none-any.whl"
```

[PyPI · 1.0.5 · 2025-11-20](https://pypi.org/project/langgraph-prebuilt/1.0.5/#files) · [PyPI · 1.0.6 · 2026-01-12](https://pypi.org/project/langgraph-prebuilt/1.0.6/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

取 `langgraph-checkpoint 4.0.0` 作为边界样本。它符合 `langgraph-prebuilt 1.0.6` 的版本约束，却落在 1.0.5 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langgraph-prebuilt 1.0.6` 的环境中，实际锁定的 `langgraph-checkpoint` 版本同时符合 `<4.0.0,>=2.1.0` 和 `<5.0.0,>=2.1.0` 吗？如果需要回滚，哪一项会先阻止它？

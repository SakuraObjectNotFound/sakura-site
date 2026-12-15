---
title: "langchain 1.2.15 · langgraph 的依赖声明有变化"
description: "装好的环境像张合影，直接依赖只是前排。langchain 1.2.14 → 1.2.15，langgraph 的声明从「<1.2.0,>=1.1.1」变为「<1.2.0,>=1.1.5」。"
pubDate: 2026-04-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-03", "source": "https://pypi.org/project/langchain/1.2.15/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.14 到 1.2.15 的变化

先在部署用的锁文件里找到 `langgraph`，记下实际锁定的版本，再对照 1.2.14 和 1.2.15 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | langgraph 的声明 |
|---|---|
| 1.2.14 | `<1.2.0,>=1.1.1` |
| 1.2.15 | `<1.2.0,>=1.1.5` |

## 对照发行文件

对照对象是 `langchain-1.2.14-py3-none-any.whl` 与 `langchain-1.2.15-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain-1.2.14-py3-none-any.whl"
python inspect_ai_wheel.py "langchain-1.2.15-py3-none-any.whl"
```

[PyPI · 1.2.14 · 2026-03-31](https://pypi.org/project/langchain/1.2.14/#files) · [PyPI · 1.2.15 · 2026-04-03](https://pypi.org/project/langchain/1.2.15/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

取 `langgraph 1.1.1` 作为边界样本。它符合 `langchain 1.2.14` 的版本约束，却落在 1.2.15 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain 1.2.15` 的环境中，实际锁定的 `langgraph` 版本同时符合 `<1.2.0,>=1.1.1` 和 `<1.2.0,>=1.1.5` 吗？如果需要回滚，哪一项会先阻止它？

---
title: "langchain-text-splitters 1.1.1 · langchain-core 的依赖声明有变化"
description: "依赖名单重新点名，锁文件里坐着哪一版？langchain-text-splitters 1.1.0 → 1.1.1，langchain-core 的声明从「<2.0.0,>=1.2.0」变为「<2.0.0,>=1.2.13」。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/langchain-text-splitters/1.1.1/#files", "publisher": "langchain-text-splitters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.0 到 1.1.1 的变化

先在部署用的锁文件里找到 `langchain-core`，记下实际锁定的版本，再对照 1.1.0 和 1.1.1 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | langchain-core 的声明 |
|---|---|
| 1.1.0 | `<2.0.0,>=1.2.0` |
| 1.1.1 | `<2.0.0,>=1.2.13` |

## 对照发行文件

对照对象是 `langchain_text_splitters-1.1.0-py3-none-any.whl` 与 `langchain_text_splitters-1.1.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_text_splitters-1.1.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_text_splitters-1.1.1-py3-none-any.whl"
```

[PyPI · 1.1.0 · 2025-12-14](https://pypi.org/project/langchain-text-splitters/1.1.0/#files) · [PyPI · 1.1.1 · 2026-02-18](https://pypi.org/project/langchain-text-splitters/1.1.1/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

取 `langchain-core 1.2.0` 作为边界样本。它符合 `langchain-text-splitters 1.1.0` 的版本约束，却落在 1.1.1 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-text-splitters 1.1.1` 的环境中，实际锁定的 `langchain-core` 版本同时符合 `<2.0.0,>=1.2.0` 和 `<2.0.0,>=1.2.13` 吗？如果需要回滚，哪一项会先阻止它？

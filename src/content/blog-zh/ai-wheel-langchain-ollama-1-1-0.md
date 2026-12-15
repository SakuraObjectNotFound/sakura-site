---
title: "langchain-ollama 1.1.0 · ollama 的依赖声明有变化"
description: "langchain-ollama 1.0.1 → 1.1.0，ollama 的声明从「<1.0.0,>=0.6.0」变为「<1.0.0,>=0.6.1」。先在锁文件里找座位，再看新版的名单。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/langchain-ollama/1.1.0/#files", "publisher": "langchain-ollama · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.1 到 1.1.0 的变化

先在部署用的锁文件里找到 `ollama`，记下实际锁定的版本，再对照 1.0.1 和 1.1.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | ollama 的声明 |
|---|---|
| 1.0.1 | `<1.0.0,>=0.6.0` |
| 1.1.0 | `<1.0.0,>=0.6.1` |

## 对照发行文件

对照对象是 `langchain_ollama-1.0.1-py3-none-any.whl` 与 `langchain_ollama-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_ollama-1.0.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_ollama-1.1.0-py3-none-any.whl"
```

[PyPI · 1.0.1 · 2025-12-12](https://pypi.org/project/langchain-ollama/1.0.1/#files) · [PyPI · 1.1.0 · 2026-04-07](https://pypi.org/project/langchain-ollama/1.1.0/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

取 `ollama 0.6.0` 作为边界样本。它符合 `langchain-ollama 1.0.1` 的版本约束，却落在 1.1.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-ollama 1.1.0` 的环境中，实际锁定的 `ollama` 版本同时符合 `<1.0.0,>=0.6.0` 和 `<1.0.0,>=0.6.1` 吗？如果需要回滚，哪一项会先阻止它？

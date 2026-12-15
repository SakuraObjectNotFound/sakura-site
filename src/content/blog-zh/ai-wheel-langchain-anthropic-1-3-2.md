---
title: "langchain-anthropic 1.3.2 · anthropic 的依赖声明有变化"
description: "langchain-anthropic 1.3.1 → 1.3.2，anthropic 的声明从「<1.0.0,>=0.75.0」变为「<1.0.0,>=0.78.0」。装好的环境像张合影，直接依赖只是前排。"
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/langchain-anthropic/1.3.2/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.3.1 到 1.3.2 的变化

先在部署用的锁文件里找到 `anthropic`，记下实际锁定的版本，再对照 1.3.1 和 1.3.2 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | anthropic 的声明 |
|---|---|
| 1.3.1 | `<1.0.0,>=0.75.0` |
| 1.3.2 | `<1.0.0,>=0.78.0` |

## 对照发行文件

对照对象是 `langchain_anthropic-1.3.1-py3-none-any.whl` 与 `langchain_anthropic-1.3.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.3.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.3.2-py3-none-any.whl"
```

[PyPI · 1.3.1 · 2026-01-05](https://pypi.org/project/langchain-anthropic/1.3.1/#files) · [PyPI · 1.3.2 · 2026-02-06](https://pypi.org/project/langchain-anthropic/1.3.2/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

取 `anthropic 0.75.0` 作为边界样本。它符合 `langchain-anthropic 1.3.1` 的版本约束，却落在 1.3.2 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-anthropic 1.3.2` 的环境中，实际锁定的 `anthropic` 版本同时符合 `<1.0.0,>=0.75.0` 和 `<1.0.0,>=0.78.0` 吗？如果需要回滚，哪一项会先阻止它？

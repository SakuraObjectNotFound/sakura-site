---
title: "langgraph 1.1.10 · langgraph-prebuilt 的依赖声明有变化"
description: "langgraph 1.1.9 → 1.1.10，langgraph-prebuilt 的声明从「<1.1.0,>=1.0.9」变为「<1.1.0,>=1.0.12」。谁把它带进环境的？先翻发行包的直接依赖。"
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://pypi.org/project/langgraph/1.1.10/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.9 到 1.1.10 的变化

先在部署用的锁文件里找到 `langgraph-prebuilt`，记下实际锁定的版本，再对照 1.1.9 和 1.1.10 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | langgraph-prebuilt 的声明 |
|---|---|
| 1.1.9 | `<1.1.0,>=1.0.9` |
| 1.1.10 | `<1.1.0,>=1.0.12` |

## 对照发行文件

对照对象是 `langgraph-1.1.9-py3-none-any.whl` 与 `langgraph-1.1.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph-1.1.9-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph-1.1.10-py3-none-any.whl"
```

[PyPI · 1.1.9 · 2026-04-21](https://pypi.org/project/langgraph/1.1.9/#files) · [PyPI · 1.1.10 · 2026-04-27](https://pypi.org/project/langgraph/1.1.10/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

取 `langgraph-prebuilt 1.0.9` 作为边界样本。它符合 `langgraph 1.1.9` 的版本约束，却落在 1.1.10 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langgraph 1.1.10` 的环境中，实际锁定的 `langgraph-prebuilt` 版本同时符合 `<1.1.0,>=1.0.9` 和 `<1.1.0,>=1.0.12` 吗？如果需要回滚，哪一项会先阻止它？

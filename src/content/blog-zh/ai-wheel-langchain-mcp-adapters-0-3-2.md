---
title: "langchain-mcp-adapters 0.3.2 · mcp 的依赖声明有变化"
description: "langchain-mcp-adapters 0.3.1 → 0.3.2，mcp 的声明从「>=1.24.0」变为「<2.0.0,>=1.24.0」。谁把它带进环境的？先翻发行包的直接依赖。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/langchain-mcp-adapters/0.3.2/#files", "publisher": "langchain-mcp-adapters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.1 到 0.3.2 的变化

先在部署用的锁文件里找到 `mcp`，记下实际锁定的版本，再对照 0.3.1 和 0.3.2 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | mcp 的声明 |
|---|---|
| 0.3.1 | `>=1.24.0` |
| 0.3.2 | `<2.0.0,>=1.24.0` |

## 对照发行文件

对照对象是 `langchain_mcp_adapters-0.3.1-py3-none-any.whl` 与 `langchain_mcp_adapters-0.3.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.2-py3-none-any.whl"
```

[PyPI · 0.3.1 · 2026-07-27](https://pypi.org/project/langchain-mcp-adapters/0.3.1/#files) · [PyPI · 0.3.2 · 2026-08-06](https://pypi.org/project/langchain-mcp-adapters/0.3.2/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

取 `mcp 2.0.0` 作为边界样本。它符合 `langchain-mcp-adapters 0.3.1` 的版本约束，却落在 0.3.2 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-mcp-adapters 0.3.2` 的环境中，实际锁定的 `mcp` 版本同时符合 `>=1.24.0` 和 `<2.0.0,>=1.24.0` 吗？如果需要回滚，哪一项会先阻止它？

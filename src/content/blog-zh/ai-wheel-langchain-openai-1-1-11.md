---
title: "langchain-openai 1.1.11 · openai 的依赖声明有变化"
description: "langchain-openai 1.1.10 → 1.1.11，openai 的声明从「<3.0.0,>=2.20.0」变为「<3.0.0,>=2.26.0」。先在锁文件里找座位，再看新版的名单。"
pubDate: 2026-03-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-09", "source": "https://pypi.org/project/langchain-openai/1.1.11/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.10 到 1.1.11 的变化

先在部署用的锁文件里找到 `openai`，记下实际锁定的版本，再对照 1.1.10 和 1.1.11 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openai 的声明 |
|---|---|
| 1.1.10 | `<3.0.0,>=2.20.0` |
| 1.1.11 | `<3.0.0,>=2.26.0` |

## 对照发行文件

对照对象是 `langchain_openai-1.1.10-py3-none-any.whl` 与 `langchain_openai-1.1.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_openai-1.1.10-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.1.11-py3-none-any.whl"
```

[PyPI · 1.1.10 · 2026-02-17](https://pypi.org/project/langchain-openai/1.1.10/#files) · [PyPI · 1.1.11 · 2026-03-09](https://pypi.org/project/langchain-openai/1.1.11/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

取 `openai 2.20.0` 作为边界样本。它符合 `langchain-openai 1.1.10` 的版本约束，却落在 1.1.11 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-openai 1.1.11` 的环境中，实际锁定的 `openai` 版本同时符合 `<3.0.0,>=2.20.0` 和 `<3.0.0,>=2.26.0` 吗？如果需要回滚，哪一项会先阻止它？

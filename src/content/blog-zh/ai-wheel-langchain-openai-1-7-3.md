---
title: "langchain-openai 1.7.3 · openai 的依赖声明有变化"
description: "直接依赖改了口风，别忘了问问锁文件。langchain-openai 1.7.2 → 1.7.3，openai 的声明从「<4.0.0,>=2.45.0」变为「>=2.45.0」。"
pubDate: 2026-10-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-26", "source": "https://pypi.org/project/langchain-openai/1.7.3/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.7.2 到 1.7.3 的变化

先在部署用的锁文件里找到 `openai`，记下实际锁定的版本，再对照 1.7.2 和 1.7.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openai 的声明 |
|---|---|
| 1.7.2 | `<4.0.0,>=2.45.0` |
| 1.7.3 | `>=2.45.0` |

## 对照发行文件

对照对象是 `langchain_openai-1.7.2-py3-none-any.whl` 与 `langchain_openai-1.7.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_openai-1.7.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.7.3-py3-none-any.whl"
```

[PyPI · 1.7.2 · 2026-10-14](https://pypi.org/project/langchain-openai/1.7.2/#files) · [PyPI · 1.7.3 · 2026-10-26](https://pypi.org/project/langchain-openai/1.7.3/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

取 `openai 4.0.0` 作为边界样本。它符合 `langchain-openai 1.7.3` 的版本约束，却落在 1.7.2 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-openai 1.7.3` 的环境中，实际锁定的 `openai` 版本同时符合 `<4.0.0,>=2.45.0` 和 `>=2.45.0` 吗？如果需要回滚，哪一项会先阻止它？

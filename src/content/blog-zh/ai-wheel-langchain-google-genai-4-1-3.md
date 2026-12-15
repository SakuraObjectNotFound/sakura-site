---
title: "langchain-google-genai 4.1.3 · langchain-core 的依赖声明有变化"
description: "名字眼熟也得看小字，版本条件就藏在后面。langchain-google-genai 4.1.2 → 4.1.3，langchain-core 的声明从「<2.0.0,>=1.2.2」变为「<2.0.0,>=1.2.5」。"
pubDate: 2026-01-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-05", "source": "https://pypi.org/project/langchain-google-genai/4.1.3/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.1.2 到 4.1.3 的变化

先在部署用的锁文件里找到 `langchain-core`，记下实际锁定的版本，再对照 4.1.2 和 4.1.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | langchain-core 的声明 |
|---|---|
| 4.1.2 | `<2.0.0,>=1.2.2` |
| 4.1.3 | `<2.0.0,>=1.2.5` |

## 对照发行文件

对照对象是 `langchain_google_genai-4.1.2-py3-none-any.whl` 与 `langchain_google_genai-4.1.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.1.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.1.3-py3-none-any.whl"
```

[PyPI · 4.1.2 · 2025-12-19](https://pypi.org/project/langchain-google-genai/4.1.2/#files) · [PyPI · 4.1.3 · 2026-01-05](https://pypi.org/project/langchain-google-genai/4.1.3/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

取 `langchain-core 1.2.2` 作为边界样本。它符合 `langchain-google-genai 4.1.2` 的版本约束，却落在 4.1.3 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-google-genai 4.1.3` 的环境中，实际锁定的 `langchain-core` 版本同时符合 `<2.0.0,>=1.2.2` 和 `<2.0.0,>=1.2.5` 吗？如果需要回滚，哪一项会先阻止它？

---
title: "langchain-anthropic 1.7.7 · pydantic 的依赖声明有变化"
description: "两张配料表摊开，找出那味变了的料。langchain-anthropic 1.7.6 → 1.7.7，pydantic 的声明从「<3.0.0,>=2.7.4」变为「>=2.7.4」。"
pubDate: 2026-10-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-27", "source": "https://pypi.org/project/langchain-anthropic/1.7.7/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.7.6 到 1.7.7 的变化

先在部署用的锁文件里找到 `pydantic`，记下实际锁定的版本，再对照 1.7.6 和 1.7.7 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | pydantic 的声明 |
|---|---|
| 1.7.6 | `<3.0.0,>=2.7.4` |
| 1.7.7 | `>=2.7.4` |

## 对照发行文件

对照对象是 `langchain_anthropic-1.7.6-py3-none-any.whl` 与 `langchain_anthropic-1.7.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.7.6-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.7.7-py3-none-any.whl"
```

[PyPI · 1.7.6 · 2026-10-12](https://pypi.org/project/langchain-anthropic/1.7.6/#files) · [PyPI · 1.7.7 · 2026-10-27](https://pypi.org/project/langchain-anthropic/1.7.7/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

取 `pydantic 3.0.0` 作为边界样本。它符合 `langchain-anthropic 1.7.7` 的版本约束，却落在 1.7.6 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-anthropic 1.7.7` 的环境中，实际锁定的 `pydantic` 版本同时符合 `<3.0.0,>=2.7.4` 和 `>=2.7.4` 吗？如果需要回滚，哪一项会先阻止它？

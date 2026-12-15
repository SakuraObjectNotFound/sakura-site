---
title: "dspy 3.2.1 · litellm 的依赖声明有变化"
description: "装好的环境像张合影，直接依赖只是前排。dspy 3.2.0 → 3.2.1，litellm 的声明从「<=1.82.6,>=1.64.0」变为「>=1.64.0」。"
pubDate: 2026-05-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-05", "source": "https://pypi.org/project/dspy/3.2.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.2.0 到 3.2.1 的变化

先在部署用的锁文件里找到 `litellm`，记下实际锁定的版本，再对照 3.2.0 和 3.2.1 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | litellm 的声明 |
|---|---|
| 3.2.0 | `<=1.82.6,>=1.64.0` |
| 3.2.1 | `>=1.64.0` |

## 对照发行文件

对照对象是 `dspy-3.2.0-py3-none-any.whl` 与 `dspy-3.2.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dspy-3.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "dspy-3.2.1-py3-none-any.whl"
```

[PyPI · 3.2.0 · 2026-04-21](https://pypi.org/project/dspy/3.2.0/#files) · [PyPI · 3.2.1 · 2026-05-05](https://pypi.org/project/dspy/3.2.1/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

取 `litellm 1.82.7` 作为边界样本。它符合 `dspy 3.2.1` 的版本约束，却落在 3.2.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `dspy 3.2.1` 的环境中，实际锁定的 `litellm` 版本同时符合 `<=1.82.6,>=1.64.0` 和 `>=1.64.0` 吗？如果需要回滚，哪一项会先阻止它？

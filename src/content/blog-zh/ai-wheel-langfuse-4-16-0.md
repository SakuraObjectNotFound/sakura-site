---
title: "langfuse 4.16.0 · opentelemetry-api 的依赖声明有变化"
description: "名字眼熟也得看小字，版本条件就藏在后面。langfuse 4.15.6 → 4.16.0，opentelemetry-api 的声明从「<2,>=1.33.1」变为「<2,>=1.45.0」。"
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/langfuse/4.16.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.15.6 到 4.16.0 的变化

先在部署用的锁文件里找到 `opentelemetry-api`，记下实际锁定的版本，再对照 4.15.6 和 4.16.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | opentelemetry-api 的声明 |
|---|---|
| 4.15.6 | `<2,>=1.33.1` |
| 4.16.0 | `<2,>=1.45.0` |

## 对照发行文件

对照对象是 `langfuse-4.15.6-py3-none-any.whl` 与 `langfuse-4.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langfuse-4.15.6-py3-none-any.whl"
python inspect_ai_wheel.py "langfuse-4.16.0-py3-none-any.whl"
```

[PyPI · 4.15.6 · 2026-09-24](https://pypi.org/project/langfuse/4.15.6/#files) · [PyPI · 4.16.0 · 2026-09-30](https://pypi.org/project/langfuse/4.16.0/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

取 `opentelemetry-api 1.33.1` 作为边界样本。它符合 `langfuse 4.15.6` 的版本约束，却落在 4.16.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langfuse 4.16.0` 的环境中，实际锁定的 `opentelemetry-api` 版本同时符合 `<2,>=1.33.1` 和 `<2,>=1.45.0` 吗？如果需要回滚，哪一项会先阻止它？

---
title: "openinference-instrumentation-anthropic 2.0.1 · openinference-semantic-conventions 的依赖声明有变化"
description: "包管理器有自己的朋友圈，直接依赖只占一层。openinference-instrumentation-anthropic 2.0.0 → 2.0.1，openinference-semantic-conventions 的声明从「>=0.1.31」变为「>=0.1.33」。"
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/2.0.1/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.0.0 到 2.0.1 的变化

先在部署用的锁文件里找到 `openinference-semantic-conventions`，记下实际锁定的版本，再对照 2.0.0 和 2.0.1 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openinference-semantic-conventions 的声明 |
|---|---|
| 2.0.0 | `>=0.1.31` |
| 2.0.1 | `>=0.1.33` |

## 对照发行文件

对照对象是 `openinference_instrumentation_anthropic-2.0.0-py3-none-any.whl` 与 `openinference_instrumentation_anthropic-2.0.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-2.0.0-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-2.0.1-py3-none-any.whl"
```

[PyPI · 2.0.0 · 2026-08-24](https://pypi.org/project/openinference-instrumentation-anthropic/2.0.0/#files) · [PyPI · 2.0.1 · 2026-08-25](https://pypi.org/project/openinference-instrumentation-anthropic/2.0.1/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

取 `openinference-semantic-conventions 0.1.31` 作为边界样本。它符合 `openinference-instrumentation-anthropic 2.0.0` 的版本约束，却落在 2.0.1 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation-anthropic 2.0.1` 的环境中，实际锁定的 `openinference-semantic-conventions` 版本同时符合 `>=0.1.31` 和 `>=0.1.33` 吗？如果需要回滚，哪一项会先阻止它？

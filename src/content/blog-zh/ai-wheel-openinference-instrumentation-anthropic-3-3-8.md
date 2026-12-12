---
title: "openinference-instrumentation-anthropic 3.3.8 · openinference-instrumentation 的依赖声明有变化"
description: "对照 openinference-instrumentation-anthropic 3.3.7 与 3.3.8 的发行元数据，检查 openinference-instrumentation 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/3.3.8/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.3.7 到 3.3.8 的变化

先在部署用的锁文件里找到 `openinference-instrumentation`，记下实际锁定的版本，再对照 3.3.7 和 3.3.8 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openinference-instrumentation 的声明 |
|---|---|
| 3.3.7 | `>=0.1.79` |
| 3.3.8 | `>=0.1.81` |

## 对照发行文件

对照对象是 `openinference_instrumentation_anthropic-3.3.7-py3-none-any.whl` 与 `openinference_instrumentation_anthropic-3.3.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.3.7-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.3.8-py3-none-any.whl"
```

[PyPI · 3.3.7 · 2026-11-19](https://pypi.org/project/openinference-instrumentation-anthropic/3.3.7/#files) · [PyPI · 3.3.8 · 2026-11-20](https://pypi.org/project/openinference-instrumentation-anthropic/3.3.8/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

取 `openinference-instrumentation 0.1.79` 作为边界样本。它符合 `openinference-instrumentation-anthropic 3.3.7` 的版本约束，却落在 3.3.8 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation-anthropic 3.3.8` 的环境中，实际锁定的 `openinference-instrumentation` 版本同时符合 `>=0.1.79` 和 `>=0.1.81` 吗？如果需要回滚，哪一项会先阻止它？

---
title: "openinference-instrumentation-langchain 0.1.89 · openinference-instrumentation 的依赖声明有变化"
description: "升级前对一遍采购单，免得安装时现场换菜。openinference-instrumentation-langchain 0.1.88 → 0.1.89，openinference-instrumentation 的声明从「>=0.1.79」变为「>=0.1.81」。"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.89/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.88 到 0.1.89 的变化

先在部署用的锁文件里找到 `openinference-instrumentation`，记下实际锁定的版本，再对照 0.1.88 和 0.1.89 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openinference-instrumentation 的声明 |
|---|---|
| 0.1.88 | `>=0.1.79` |
| 0.1.89 | `>=0.1.81` |

## 对照发行文件

对照对象是 `openinference_instrumentation_langchain-0.1.88-py3-none-any.whl` 与 `openinference_instrumentation_langchain-0.1.89-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.88-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.89-py3-none-any.whl"
```

[PyPI · 0.1.88 · 2026-11-19](https://pypi.org/project/openinference-instrumentation-langchain/0.1.88/#files) · [PyPI · 0.1.89 · 2026-11-20](https://pypi.org/project/openinference-instrumentation-langchain/0.1.89/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

取 `openinference-instrumentation 0.1.79` 作为边界样本。它符合 `openinference-instrumentation-langchain 0.1.88` 的版本约束，却落在 0.1.89 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation-langchain 0.1.89` 的环境中，实际锁定的 `openinference-instrumentation` 版本同时符合 `>=0.1.79` 和 `>=0.1.81` 吗？如果需要回滚，哪一项会先阻止它？

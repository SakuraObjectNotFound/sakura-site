---
title: "openinference-instrumentation-anthropic 3.4.0 · openinference-instrumentation 的依赖声明有变化"
description: "对照 openinference-instrumentation-anthropic 3.3.9 与 3.4.0 的发行元数据，检查 openinference-instrumentation 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/3.4.0/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.3.9 到 3.4.0 的变化

先在部署用的锁文件里找到 `openinference-instrumentation`，记下实际锁定的版本，再对照 3.3.9 和 3.4.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openinference-instrumentation 的声明 |
|---|---|
| 3.3.9 | `>=0.1.82` |
| 3.4.0 | `>=0.1.83` |

## 对照发行文件

对照对象是 `openinference_instrumentation_anthropic-3.3.9-py3-none-any.whl` 与 `openinference_instrumentation_anthropic-3.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.3.9-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-3.4.0-py3-none-any.whl"
```

[PyPI · 3.3.9 · 2026-11-21](https://pypi.org/project/openinference-instrumentation-anthropic/3.3.9/#files) · [PyPI · 3.4.0 · 2026-12-03](https://pypi.org/project/openinference-instrumentation-anthropic/3.4.0/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

取 `openinference-instrumentation 0.1.82` 作为边界样本。它符合 `openinference-instrumentation-anthropic 3.3.9` 的版本约束，却落在 3.4.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation-anthropic 3.4.0` 的环境中，实际锁定的 `openinference-instrumentation` 版本同时符合 `>=0.1.82` 和 `>=0.1.83` 吗？如果需要回滚，哪一项会先阻止它？

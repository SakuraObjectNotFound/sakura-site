---
title: "openinference-instrumentation-anthropic 1.1.0 · openinference-semantic-conventions 的依赖声明有变化"
description: "谁把它带进环境的？先翻发行包的直接依赖。openinference-instrumentation-anthropic 1.0.6 → 1.1.0，openinference-semantic-conventions 的声明从「>=0.1.17」变为「>=0.1.30」。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/1.1.0/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.6 到 1.1.0 的变化

先在部署用的锁文件里找到 `openinference-semantic-conventions`，记下实际锁定的版本，再对照 1.0.6 和 1.1.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openinference-semantic-conventions 的声明 |
|---|---|
| 1.0.6 | `>=0.1.17` |
| 1.1.0 | `>=0.1.30` |

## 对照发行文件

对照对象是 `openinference_instrumentation_anthropic-1.0.6-py3-none-any.whl` 与 `openinference_instrumentation_anthropic-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.6-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.1.0-py3-none-any.whl"
```

[PyPI · 1.0.6 · 2026-06-02](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.6/#files) · [PyPI · 1.1.0 · 2026-07-30](https://pypi.org/project/openinference-instrumentation-anthropic/1.1.0/#files)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

取 `openinference-semantic-conventions 0.1.17` 作为边界样本。它符合 `openinference-instrumentation-anthropic 1.0.6` 的版本约束，却落在 1.1.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation-anthropic 1.1.0` 的环境中，实际锁定的 `openinference-semantic-conventions` 版本同时符合 `>=0.1.17` 和 `>=0.1.30` 吗？如果需要回滚，哪一项会先阻止它？

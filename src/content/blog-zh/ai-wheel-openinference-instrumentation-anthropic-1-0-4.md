---
title: "openinference-instrumentation-anthropic 1.0.4 · openinference-instrumentation 的依赖声明有变化"
description: "名字眼熟也得看小字，版本条件就藏在后面。openinference-instrumentation-anthropic 1.0.3 → 1.0.4，openinference-instrumentation 的声明从「>=0.1.49」变为「>=0.1.50」。"
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/openinference-instrumentation-anthropic/1.0.4/#files", "publisher": "openinference-instrumentation-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.3 到 1.0.4 的变化

先在部署用的锁文件里找到 `openinference-instrumentation`，记下实际锁定的版本，再对照 1.0.3 和 1.0.4 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openinference-instrumentation 的声明 |
|---|---|
| 1.0.3 | `>=0.1.49` |
| 1.0.4 | `>=0.1.50` |

## 对照发行文件

对照对象是 `openinference_instrumentation_anthropic-1.0.3-py3-none-any.whl` 与 `openinference_instrumentation_anthropic-1.0.4-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.3-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_anthropic-1.0.4-py3-none-any.whl"
```

[PyPI · 1.0.3 · 2026-05-11](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.3/#files) · [PyPI · 1.0.4 · 2026-05-14](https://pypi.org/project/openinference-instrumentation-anthropic/1.0.4/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

取 `openinference-instrumentation 0.1.49` 作为边界样本。它符合 `openinference-instrumentation-anthropic 1.0.3` 的版本约束，却落在 1.0.4 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation-anthropic 1.0.4` 的环境中，实际锁定的 `openinference-instrumentation` 版本同时符合 `>=0.1.49` 和 `>=0.1.50` 吗？如果需要回滚，哪一项会先阻止它？
